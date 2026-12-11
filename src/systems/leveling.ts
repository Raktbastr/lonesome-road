import type { GameState, Player } from "../state/types"

export function levelFromXp(xp: number): number {
    switch (true) {
        case xp < 0:
            return -1
        case xp < 50:
            return Math.trunc(xp*0.1)
        case xp >= 50 && xp < 80:
            return 5
        case xp >= 9430:
            return 30
        case xp >= 80:
            let l = 1
            while (xp > xpForLevel(l+1)) l++
            return l
    }
    return -1
}

const xpForLevel = (level: number) => Math.round(0.1 * ((10 * level) + (1.1 ** (2 * level)) * level))

export function gainXp(gs: GameState, amount: number) {
    const before = levelFromXp(gs.player.xp)
    gs.player.xp += amount
    const after = levelFromXp(gs.player.xp)

    if (after > before) {
        // TODO: Notification
        // TODO: gs.player.hp = getMaxHp(gs.player)
    }
}