export interface GameState {
    version: number
    // TODO screen: ScreenRef
    player: Player
    // TODO messages: Messages

}

export interface Player {
    name: string,
    level: number,
    xp: number,

    maxHp: number,
    hp: number,
    rads: number,

    caps: number,
    preWarMoney: number,

    equipped: {
        weapon: Weapon
        armor: Armor
    }
}

const DAMAGE_TYPES = {
    blunt: { name: "Blunt" },
    sharp: { name: "Sharp" },
    ballistic: { name: "Ballistic" },
    laser: { name: "Laser" },
    plasma: { name: "Plasma" },
} as const
export type DamageTypeKey = keyof typeof DAMAGE_TYPES

const DAMAGE_EFFECTS = {
    none: { name: "None" },
    spike: { name: "Spiked" },
    fire: { name: "Incendiary" },
    poison: { name: "Poisonous" },
    explode: { name: "Explosive" },
    pierce: { name: "Armor-piercing" },
    freeze: { name: "Freezing" },
} as const
export type DamageEffectKey = keyof typeof DAMAGE_EFFECTS

const ARMOR_TYPES = {
    under: { name: "Under Armor" },
    normal: { name: "Armor" },
    power: { name: "Power Armor" },
} as const
export type ArmorTypeKey = keyof typeof ARMOR_TYPES

const ITEM_TYPES = {
    junk: { name: "Junk" },
    aid: { name: "Aid" },
} as const
export type ItemTypeKey = keyof typeof ITEM_TYPES

type EffectTypes = {
    grantHealth: { amount: number }
    grantRads: { amount: number }
    removeRads: { amount: number }
    grantRadResist: { amount: number; duration: number }
    grantDmgResist: { amount: number }
    grantDmgBoost: { amount: number }
    grantExtraTurn: { amount: number }
    grantSpecial: { s: number; p: number; e: number; c: number; i: number; a: number; l: number; duration: number }
}
export type ItemEffectKey = keyof EffectTypes
export type ItemEffect = { [K in ItemEffectKey]: { type: K } & EffectTypes[K] }[ItemEffectKey]

export interface Weapon {
    name: string
    id: string
    description: string
    damageType: DamageTypeKey
    damageEffect: DamageEffectKey
    projectiles: number
    isUnique: boolean

    true_damage: number
    true_cost: number
    true_weight: number
}

export interface Armor {
    name: string,
    id: string,
    description: string
    armorType: ArmorTypeKey
    isUnique: boolean

    true_stats: Record<DamageTypeKey, {
        threshold: number
        resistance: number
    }>

    true_cost: number
    true_weight: number
}

export interface Item {
    name: string
    id: string
    description: string
    itemType: ItemTypeKey
    itemEffect: ItemEffectKey
    isUnique: boolean
    isConsumable: boolean

    true_cost: number
    true_weight: number
}