export interface FavoriteItem {
    musicName: string;
    musicUrl: string;
    imageUrl: string;
    musicNameNative: string|null;
    artistNameMain: string;
    artistNameNative: string|null;
    id: number|null;
}
export interface FavoriteStatus{
    status: boolean;
    currentId: number;
}