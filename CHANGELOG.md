# Changelog

## 0.1.0

First release, taken from cruise-interview's `src/minesweeper/mine-sweep/dto/`:

- Requests: `ICreateGameRequestDto`, `IMakeMoveRequestDto`, `IResumeGameRequestDto`
- Replies: `IGameCreatedDto`, `IGameResumedDto`, `IPlayerTurnOutcomeDto`, `IRevealedCellContent`, enum `PlayerStatus`
- Errors: `IErrorEvent`, enum `ErrorCode`

Differences from the copies previously kept in cruise-frontend:

- `IResumeGameRequestDto` names its field `gameBoardUuid`, as the server does, not `gameBoardId`.
- IDs that are UUIDs are typed `string`. The server can keep its stricter `UUID` type in the classes that implement these interfaces.
