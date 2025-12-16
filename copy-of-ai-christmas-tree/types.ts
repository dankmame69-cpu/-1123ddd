export interface ChatMessage {
    id: string;
    role: 'user' | 'assistant' | 'system';
    text: string;
    timestamp: number;
}

export interface TreeSettings {
    lightsOn: boolean;
    musicOn: boolean;
    snowIntensity: number;
}

export enum OrnamentColor {
    RED = 'bg-red-500',
    BLUE = 'bg-blue-500',
    GOLD = 'bg-yellow-400',
    SILVER = 'bg-gray-200',
    PURPLE = 'bg-purple-500'
}