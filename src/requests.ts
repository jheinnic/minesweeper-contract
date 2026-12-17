/** Body of `POST /game/`. */
export interface ICreateGameRequestDto {
   /** At least 3. */
   readonly xSize: number;

   /** At least 3. */
   readonly ySize: number;

   /** At least 1, and fewer than xSize * ySize. */
   readonly mineCount: number;
}

/** Body of `PUT /game/`. */
export interface IMakeMoveRequestDto {
   /** Must match the nextTurnId from the previous reply. Positive 32-bit integer. */
   readonly turnId: number;

   /** Zero-based column. */
   readonly xCell: number;

   /** Zero-based row. */
   readonly yCell: number;
}

export interface IResumeGameRequestDto {
   /** The gameBoardId from the IGameCreatedDto reply. A UUID string. */
   readonly gameBoardUuid: string;
}
