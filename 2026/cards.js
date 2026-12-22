const cards = [
 [
  "Pawn (Black)",
  "Piece",
  "A foot soldier who stands as the first line of defense for the black king."
 ],
 [
  "Pawn (White)",
  "Piece",
  "A sometimes overlooked piece that can make or break a game, especially when reaching the end of the board."
 ],
 [
  "Knight (Black)",
  "Piece",
  "A versatile defender of the black king, especially critical in closed positions."
 ],
 [
  "Knight (White)",
  "Piece",
  "A tricky, maneuvering piece that reaches its maximum power when stationed in the center of the board."
 ],
 [
  "Dark-Square Bishop (White)",
  "Piece",
  "A long-range sniper that attacks from distance and is sometimes overlooked."
 ],
 [
  "Light-Square Bishop (White)",
  "Piece",
  "A favorite piece of world champions, especially those who prefer bishops over knights."
 ],
 [
  "Dark-Square Bishop (Black)",
  "Piece",
  "A pivotal piece in keeping White’s forces at bay, often important to keep on the board."
 ],
 [
  "Light-Square Bishop (Black)",
  "Piece",
  "Bishops love open diagonals and are especially strong in the endgame."
 ],
 [
  "Rook (White)",
  "Piece",
  "With many pieces on the board, Rooks are often relegated to defense of the King."
 ],
 [
  "Rook (Black)",
  "Piece",
  "In the endgame, Rooks come to life, often to escort pawns or dart behind enemy lines."
 ],
 [
  "Queen (White)",
  "Piece",
  "Moving as both a Bishop and Rook combined, the Queen can cover the most squares at one time."
 ],
 [
  "Queen (Black)",
  "Piece",
  "Your Queen is powerful, but bringing her out too early can backfire if you aren’t careful."
 ],
 [
  "King (White)",
  "Piece",
  "The commander of its army, the King often prefers to observe the action rather than become part of it."
 ],
 [
  "King (Black)",
  "Piece",
  "In the endgame, the King’s true power is revealed when he advances to lead his remaining pawns down the board."
 ],
 [
  "e4",
  "Opening",
  "The “best by test” first move, often leading to open, tactical middle games."
 ],
 [
  "d4",
  "Opening",
  "A popular first move, preferred by positional and calculating players."
 ],
 [
  "c4",
  "Opening",
  "Popularized by English players, now beloved as a solid, but somewhat offbeat opening option."
 ],
 [
  "Nf3",
  "Opening",
  "Solid, flexible, and often lethal, 1. Nf3 is often employed by the world’s strongest players."
 ],
 [
  "b3",
  "Opening",
  "A less common, modern approach to opening theory, used to get ‘fresh’ positions."
 ],
 [
  "f4",
  "Opening",
  "Bird’s Opening is an aggressive, unconventional chess opening oftenplayed in blitz."
 ],
 [
  "Sicilian Defense",
  "Opening",
  "Black’s most fighting response to 1. e4... hope you brought your opening book."
 ],
 [
  "Caro-Kann Defense",
  "Opening",
  "Especially common at the novice ranks, this defense can be other-worldly, or a theoretical slog."
 ],
 [
  "Ruy Lopez",
  "Opening",
  "Named after Ruy López de Segura, also called “the Spanish”, one of the most studied openings in history."
 ],
 [
  "Queen’s Gambit",
  "Opening",
  "After 1. d4 d5, White offers the c-pawn with 2. c4... will Black accept this “free” pawn?"
 ],
 [
  "Nimzo-Indian Defense",
  "Opening",
  "A highly reputable and flexible chess opening for Black against 1. d4."
 ],
 [
  "King’s Indian Defense",
  "Opening",
  "A favorite opening system for Black, chock full of tricks and traps."
 ],
 [
  "Italian Game",
  "Opening",
  "Another historical opening, likely to lead to the Giuoco Piano or more aggressive ‘Fried Liver Attack’."
 ],
 [
  "Slav Defense",
  "Opening",
  "A fighting option against the Queen’s Gambit focusing on pawn structure and dark square maneuvers."
 ],
 [
  "London System",
  "Opening",
  "A stable, reliable opening arising from d4… which may also bore your opponent to sleep."
 ],
 [
  "Classical Chess",
  "Time control",
  "The most “official” time control, often regarded as the gold standard for competitive play."
 ],
 [
  "Rapid Chess",
  "Time control",
  "A happy medium between Classical and Blitz chess."
 ],
 [
  "Blitz Chess",
  "Time control",
  "A favorite time control for casual chess, often employed in social environments and online."
 ],
 [
  "Check",
  "Concept",
  "Check! Your king is under attack and you must get him to safety on the next move."
 ],
 [
  "Online Chess",
  "Game type",
  "Tens of millions of online chess games are played per day on computers and phones around the world."
 ],
 [
  "Correspondence Chess",
  "Game type",
  "Before phones and computers, players commonly competed using the national postal service."
 ],
 [
  "Stalemate",
  "Draw type",
  "You aren’t in check, but there are no legal moves on the board... it’s a draw."
 ],
 [
  "Castling",
  "Concept",
  "A hallmark of the opening phase, castling brings your king to safety while developing a rook."
 ],
 [
  "Tempo",
  "Concept",
  "Italian for “time”, refers to a single turn or move on the board."
 ],
 [
  "En Passant",
  "Concept",
  "A mythical move allowing you to capture a pawn behind the square it landed on."
 ],
 [
  "Blindfold Chess",
  "Game type",
  "An unusual skill developed by strong players, enabling them to play chess without looking at the board."
 ],
 [
  "Bullet Chess",
  "Time control",
  "The fastest time control! Pieces move at Mach speeds, watch out for your clock."
 ],
 [
  "Checkmate",
  "Game state",
  "The ultimate objective: a position where the king is under attack and cannot escape capture."
 ],
 [
  "Zugzwang",
  "Concept",
  "There is no good path forward – you must make a move, but all roads lead to a menacing outcome."
 ],
 [
  "Chessboxing",
  "Game type",
  "Alternating rounds of chess and boxing, where you can win by checkmate or knockout."
 ],
 [
  "Fifty-Move Rule",
  "Draw type",
  "After fifty moves without a pawn move or capture, you may claim a draw."
 ],
 [
  "Threefold Repetition",
  "Draw type",
  "When an exact position has repeated at least three times, a player can claim a draw."
 ],
 [
  "Fork",
  "Concept",
  "A tactical motif when a piece moves to attack at least two pieces at once."
 ],
 [
  "Pin",
  "Concept",
  "Relative and absolute pins result when you can’t or shouldn’t move the piece in front of another."
 ],
 [
  "Skewer",
  "Concept",
  "Achieved when attacking an opponent’s piece through another piece!"
 ],
 [
  "Prophylaxis",
  "Concept",
  "The concept of proactively defending your position, despite not needing to immediately."
 ],
 [
  "King Safety",
  "Concept",
  "One of the strongest indicators of a game evaluation - an unsafe king can quickly spell disaster."
 ],
 [
  "Paul Morphy",
  "Legend",
  "An American who dominated the global chess scene in the 1800s, known for his blindfold simuls."
 ],
 [
  "Wilhelm Steinitz",
  "Legend",
  "The first official chess world champion, achieved by defeating Zukertort in 1886."
 ],
 [
  "Emanuel Lasker",
  "Legend",
  "The longest undisputed reign of any world champion, holding the title for 27 years from 1894 to 1921"
 ],
 [
  "José Raúl Capablanca",
  "Legend",
  "The third chess world champion ushered in a modern era of chess with his exceptional precision & endgame play."
 ],
 [
  "Ruy López de Segura",
  "Legend",
  "A Spanish priest and strong chess player who popularized early opening theory."
 ],
 [
  "Howard Staunton",
  "Legend",
  "The English player who championed standardized, international customs for chess."
 ],
 [
  "The Immortal Game",
  "Famous game",
  "Anderssen gave up both rooks, a bishop, and his queen, for checkmate, defining the romantic era of chess."
 ],
 [
  "The Gold Coin Game",
  "Famous game",
  "The game containing a move so beautiful that spectators showered the board with gold coins."
 ],
 [
  "The Opera Game",
  "Famous game",
  "Morphy’s brilliant attacking masterpiece, played against two aristocrats during an opera."
 ],
 [
  "Game of the Century",
  "Famous game",
  "A queen sacrifice followed by a stunning knight windmill, proving the power of superior calculation."
 ],
 [
  "Expert",
  "Title",
  "A well-respected chess title achieved through rigorous training and dedication."
 ],
 [
  "Master",
  "Title",
  "An elite title reflecting the top percentile of competitive players, lauded in society as a top intellectual achievement."
 ],
 [
  "Grandmaster",
  "Title",
  "Congratulations, you have proved your skill and become the ultimate master of squares."
 ],
 [
  "Stalemate",
  "Concept",
  "You aren’t in check, but there are no legal moves on the board... it’s a draw."
 ],
 [
  "Bullet Chess",
  "Game type",
  "The fastest time control! Pieces move at Mach speeds, watch out for your clock."
 ],
 [
  "Chessboxing",
  "Game type",
  "Alternating rounds of chess and boxing, where you can win by checkmate or knockout."
 ],
 [
  "Paul Morphy",
  "Legend",
  "An American who dominated the global chess scene in the 1800s, known for his blindfold simuls."
 ],
 [
  "José Raúl Capablanca",
  "Legend",
  "The third chess world champion ushered in a modern era of chess with his exceptional precision & endgame play."
 ],
 [
  "The Gold Coin Game",
  "Famous game",
  "The game containing a move so beautiful that spectators showered the board with gold coins."
 ],
 [
  "Game of the Century",
  "Famous game",
  "A queen sacrifice followed by a stunning knight windmill, proving the power of superior calculation."
 ],
 [
  "Grandmaster",
  "Title",
  "Congratulations, you have proved your skill and become the ultimate master of squares."
 ],
 [
  "Stalemate",
  "Concept",
  "You aren’t in check, but there are no legal moves on the board... it’s a draw."
 ],
 [
  "Bullet Chess",
  "Game type",
  "The fastest time control! Pieces move at Mach speeds, watch out for your clock."
 ],
 [
  "Chessboxing",
  "Game type",
  "Alternating rounds of chess and boxing, where you can win by checkmate or knockout."
 ],
 [
  "Paul Morphy",
  "Legend",
  "An American who dominated the global chess scene in the 1800s, known for his blindfold simuls."
 ],
 [
  "José Raúl Capablanca",
  "Legend",
  "The third chess world champion ushered in a modern era of chess with his exceptional precision & endgame play."
 ],
 [
  "The Gold Coin Game",
  "Famous game",
  "The game containing a move so beautiful that spectators showered the board with gold coins."
 ],
 [
  "Game of the Century",
  "Famous game",
  "A queen sacrifice followed by a stunning knight windmill, proving the power of superior calculation."
 ],
 [
  "Grandmaster",
  "Title",
  "Congratulations, you have proved your skill and become the ultimate master of squares."
 ],
 [
  "Halloween Gambit",
  "Opening",
  "White sacrifices a knight on move four. Is it a trick, or a treat for Black?"
 ],
 [
  "Poisoned Pawn",
  "Concept",
  "A “free” pawn… but taking it may come at a terrifying cost."
 ],
 [
  "Frankenstein-Dracula",
  "Opening",
  "A spooky variation of the Vienna Game. Can White keep their cool under monstrous pressure?"
 ],
 [
  "Frankenstein-Dracula",
  "Full-art Secret Rare",
  "The full-art adaptation of the Frankenstein-Dracula Variation."
 ]
];