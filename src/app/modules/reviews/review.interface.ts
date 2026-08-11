export interface IReviewPayload {
  rating: number;
  comment?: string;
  productId: string;
}

export interface IReviewUpdatePayload {
  rating?: number;
  comment?: string;
}
