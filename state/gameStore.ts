import { create } from 'zustand';
import { nanoid } from 'nanoid';

export type BatterResult =
  | 'single'
  | 'walk'
  | 'double'
  | 'triple'
  | 'home_run'
  | 'out_first_or_k'
  | 'k_looking_or_dp';

export interface Player {
  id: string;
  name: string;
  teamPreference?: string;
  balance: number;
}

export interface RoomState {
  roomCode: string;
  hostId: string;
  pot: number;
  anteAmount: number;
  lineup: Player[];
  currentBatterIndex: number;
  isStarted: boolean;
  rootingTeamByPlayerId: Record<string, string | undefined>;
  currentBattingTeam?: string;
  leastWinnerIdAtEnd?: string;
}

interface GameStoreState {
  meId: string | null;
  rooms: Record<string, RoomState>;
  createRoom: (hostName: string) => { roomCode: string };
  joinRoom: (roomCode: string, playerName: string) => boolean;
  setTeam: (roomCode: string, playerId: string, team: string) => void;
  startGame: (roomCode: string) => void;
  setCurrentBattingTeam: (roomCode: string, team: string) => void;
  applyBatterResult: (roomCode: string, battingTeam: string, result: BatterResult) => void;
  endGame: (roomCode: string) => void;
}

function generateRoomCode(): string {
  return Math.random().toString(36).slice(2, 8).toUpperCase();
}

function getDeltaForResult(result: BatterResult): number {
  switch (result) {
    case 'single':
    case 'walk':
      return 1;
    case 'double':
      return 2;
    case 'triple':
      return 3;
    case 'home_run':
      return Number.POSITIVE_INFINITY; // special: handled separately
    case 'out_first_or_k':
      return -1;
    case 'k_looking_or_dp':
      return -2;
  }
}

export const useGameStore = create<GameStoreState>((set, get) => ({
  meId: null,
  rooms: {},

  createRoom: (hostName) => {
    const hostId = nanoid();
    const roomCode = generateRoomCode();
    const host: Player = { id: hostId, name: hostName, balance: 0 };
    const room: RoomState = {
      roomCode,
      hostId,
      pot: 0,
      anteAmount: 1,
      lineup: [host],
      currentBatterIndex: 0,
      isStarted: false,
      rootingTeamByPlayerId: {},
    };
    set((s) => ({ meId: hostId, rooms: { ...s.rooms, [roomCode]: room } }));
    return { roomCode };
  },

  joinRoom: (roomCode, playerName) => {
    const room = get().rooms[roomCode];
    if (!room) return false;
    const newPlayer: Player = { id: nanoid(), name: playerName, balance: 0 };
    set((s) => ({
      meId: newPlayer.id,
      rooms: {
        ...s.rooms,
        [roomCode]: { ...room, lineup: [...room.lineup, newPlayer] },
      },
    }));
    return true;
  },

  setTeam: (roomCode, playerId, team) => {
    const room = get().rooms[roomCode];
    if (!room) return;
    set((s) => ({
      rooms: {
        ...s.rooms,
        [roomCode]: {
          ...room,
          rootingTeamByPlayerId: { ...room.rootingTeamByPlayerId, [playerId]: team },
          lineup: room.lineup.map((p) => (p.id === playerId ? { ...p, teamPreference: team } : p)),
        },
      },
    }));
  },

  startGame: (roomCode) => {
    const room = get().rooms[roomCode];
    if (!room) return;
    const shuffled = [...room.lineup]
      .map((p) => ({ p, r: Math.random() }))
      .sort((a, b) => a.r - b.r)
      .map(({ p }) => p);
    const anteAmount = room.anteAmount;
    const pot = anteAmount * shuffled.length; // everyone antes at start
    const lineup = shuffled.map((p) => ({ ...p, balance: p.balance - anteAmount }));
    set((s) => ({
      rooms: {
        ...s.rooms,
        [roomCode]: { ...room, lineup, pot, currentBatterIndex: 0, isStarted: true },
      },
    }));
  },

  setCurrentBattingTeam: (roomCode, team) => {
    const room = get().rooms[roomCode];
    if (!room) return;
    set((s) => ({
      rooms: { ...s.rooms, [roomCode]: { ...room, currentBattingTeam: team } },
    }));
  },

  applyBatterResult: (roomCode, battingTeam, result) => {
    const room = get().rooms[roomCode];
    if (!room || !room.isStarted) return;

    const playerIndex = room.currentBatterIndex % room.lineup.length;
    const currentPlayer = room.lineup[playerIndex];
    const playerTeam = room.rootingTeamByPlayerId[currentPlayer.id];
    const isPlayerTeamAtBat = playerTeam === battingTeam;

    const delta = getDeltaForResult(result);

    let newPot = room.pot;
    let lineup = [...room.lineup];

    function updateBalance(playerId: string, change: number) {
      lineup = lineup.map((p) => (p.id === playerId ? { ...p, balance: p.balance + change } : p));
    }

    if (result === 'home_run') {
      if (isPlayerTeamAtBat) {
        // player takes entire pot
        updateBalance(currentPlayer.id, newPot);
        newPot = 0;
      } else {
        // exception: opposing HR => pay $4
        updateBalance(currentPlayer.id, -4);
        newPot += 4;
      }
    } else if (delta > 0) {
      if (isPlayerTeamAtBat) {
        const take = Math.min(delta, newPot);
        updateBalance(currentPlayer.id, take);
        newPot -= take;
      } else {
        updateBalance(currentPlayer.id, -delta);
        newPot += delta;
      }
    } else if (delta < 0) {
      const amount = Math.abs(delta);
      if (isPlayerTeamAtBat) {
        updateBalance(currentPlayer.id, -amount);
        newPot += amount;
      } else {
        const take = Math.min(amount, newPot);
        updateBalance(currentPlayer.id, take);
        newPot -= take;
      }
    }

    if (newPot === 0) {
      const anteAmount = room.anteAmount;
      newPot = anteAmount * lineup.length;
      lineup = lineup.map((p) => ({ ...p, balance: p.balance - anteAmount }));
    }

    const nextIndex = (playerIndex + 1) % lineup.length;

    set((s) => ({
      rooms: {
        ...s.rooms,
        [roomCode]: { ...room, lineup, pot: newPot, currentBatterIndex: nextIndex },
      },
    }));
  },

  endGame: (roomCode) => {
    const room = get().rooms[roomCode];
    if (!room) return;
    let lineup = [...room.lineup];
    // Find player with the lowest balance (won the least)
    const lowest = lineup.reduce((min, p) => (p.balance < min.balance ? p : min), lineup[0]);
    if (room.pot > 0) {
      lineup = lineup.map((p) => (p.id === lowest.id ? { ...p, balance: p.balance + room.pot } : p));
    }
    set((s) => ({
      rooms: {
        ...s.rooms,
        [roomCode]: { ...room, lineup, pot: 0, leastWinnerIdAtEnd: lowest.id },
      },
    }));
  },
}));
