export interface CreateCardRequest {
  number: string;
  expirationDate: string;
  cvv: string;
  cardHolderName: string;
  isDefault: boolean;
}

export interface DeleteCardRequest {
  cardId: string;
}

export interface UpdateCardRequest {
  cardId: string;
  number: string;
  holder: string;
  expirationDate: string;
  cvv: string;
  isDefault: boolean;
}

export interface SetAsPrimaryRequest {
  cardId: string;
}