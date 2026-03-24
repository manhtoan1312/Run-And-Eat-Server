export declare class PointDto {
    lat: number;
    lng: number;
    altitude?: number;
    accuracy?: number;
    speed?: number;
    heading?: number;
    recordedAt: string;
}
export declare class AddPointsDto {
    points: PointDto[];
}
