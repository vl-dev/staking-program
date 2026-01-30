import {
  Connection,
  Keypair,
  PublicKey,
  Transaction,
  TransactionInstruction,
  sendAndConfirmTransaction,
} from "@solana/web3.js";

const PROGRAM_ID = new PublicKey("CprpTe4ECmpdUiNQ3UDEkP2jS4xG7MtuWr8kYMA5ADdp");

async function main() {
  const connection = new Connection("http://localhost:8899", "confirmed");

  // Create a payer keypair and airdrop some SOL
  const payer = Keypair.generate();
  console.log("Payer:", payer.publicKey.toBase58());

  const airdropSig = await connection.requestAirdrop(payer.publicKey, 1e9);
  await connection.confirmTransaction(airdropSig);
  console.log("Airdropped 1 SOL to payer");

  // Create a simple instruction that calls our program
  const instruction = new TransactionInstruction({
    keys: [],
    programId: PROGRAM_ID,
    data: Buffer.from([]),
  });

  const transaction = new Transaction().add(instruction);

  // Send and confirm the transaction
  const signature = await sendAndConfirmTransaction(connection, transaction, [payer]);
  console.log("Transaction successful!");
  console.log("Signature:", signature);
}

main().catch(console.error);
