// import OpenAI from "openai";
// import dotenv from "dotenv";

// dotenv.config();

// const openai = new OpenAI({
//     apiKey: process.env.OPENAI_API_KEY
// });

// async function generateEinfach4() {

//     // Text von der API generieren lassen
//     const completion = await openai.chat.completions.create({
//         model: "gpt-4o-mini",
//         messages: [
//             {
//                 role: "user",
//                 content: "Schreibe einen einfachen deutschen Text mit mehreren kurzen Sätzen über ein Sportereignis."
//             }
//         ],
//         temperature: 0.7
//     });

//     const text = completion.choices[0].message.content;

//     console.log("Generierter Text:\n", text);

//     let index = 1;
//     const result = [];

//     // Zeilenumbrüche entfernen
//     const cleanedText = text.replace(/\n/g, " ");

//     const words = cleanedText.split(/\s+/);

//     words.forEach(word => {
//         const firstChar = word.charAt(0);

//         result.push({
//             index: index++,
//             s: word,
//             g: firstChar === firstChar.toUpperCase() ? 1 : 0
//         });
//     });

//     return result;
// }

// // Nutzung
// generateEinfach4().then(data => {
//     console.log("\nEinfach4 Objekt:");
//     console.log(JSON.stringify(data, null, 2));
// });
