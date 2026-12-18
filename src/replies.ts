export enum PlayerStatus {
   PLAYING = 'playing',
   WINNER = 'winner',
   DEFEATED = 'defeated'
}

/**
 * Cartesian coordinates and an indicator as to cell content.
 *
 * Content is 0 through 8 if there are 0 through 8 adjacent cells with a mine present.
 *
 * Content is 9 if there is a mine in this cell itself.  No information is given about
 * neighboring cells in this case, but it also usually means the game is over anyhow,
 * and only appears when we reveal all board content at game over.
 */
export interface IRevealedCellContent {
   /** Zero-based column. */
   readonly xCell: number;

   /** Zero-based row. */
   readonly yCell: number;

   /** 0 through 9; see above. */
   readonly content: number;
}

/** Reply to `POST /game/`. */
export interface IGameCreatedDto {
   /** A UUID string. */
   readonly gameBoardId: string;

   /** Positive 32-bit integer; send it back as the first move's turnId. */
   readonly firstTurnId: number;

   /** Echoes back the collumn count */
   readonly xSize: number;

   /** Echoes back the row count */
   readonly ySize: number;

   /** Calculates the safe cell count after subtracting the initial mine count */
   readonly safeCellsLeft: number;
}

export interface IGameResumedDto {
   /** A UUID string. */
   readonly gameBoardId: string;

   /** Positive 32-bit integer. */
   readonly latestTurnId: number;

   readonly cellsRevealed: ReadonlyArray<IRevealedCellContent>;

   readonly safeCellsLeft: number;
}

/** Reply to `PUT /game/`. */
export interface IPlayerTurnOutcomeDto {
   /** The turnId of the move this reply answers. */
   readonly afterTurnId: number;

   /**
    * The turnId to send with the next move: a positive 32-bit integer while
    * playerStatus is PLAYING, and -1 once the game is over.
    */
   readonly nextTurnId: number;

   readonly playerStatus: PlayerStatus;

   /** Cells uncovered by this move; at game over, also every mine (content 9). */
   readonly cellsRevealed: ReadonlyArray<IRevealedCellContent>;

   /** Zero or more. */
   readonly safeCellsLeft: number;
}
