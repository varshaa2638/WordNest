async function getDefinition() {
    const word = document.getElementById("wordInput").value.trim();
    const resultDiv = document.getElementById("result");
    if (!word) return;

    resultDiv.innerHTML = "Loading...";

    try {
        const res = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`);
        if (!res.ok) throw new Error("Word not found");

        const data = await res.json();
        const entry = data[0];

        const phonetic = entry.phonetics?.[0]?.text || "N/A";
        const audio = entry.phonetics?.[0]?.audio;
        const meaning = entry.meanings?.[0];
        const def = meaning.definitions?.[0];

        resultDiv.innerHTML = `
        <h2>${entry.word}</h2>
        <p><strong>Phonetic:</strong> ${phonetic} 
          ${audio ? `<button onclick="playAudio('${audio}')">🔊</button>` : ""}
        </p>
        <p><strong>Part of Speech:</strong> ${meaning.partOfSpeech}</p>
        <p><strong>Definition:</strong> ${def.definition}</p>
        <p><strong>Example:</strong> ${def.example || "No example available."}</p>
        <button onclick="speak('${entry.word}')">Speak Word</button>
      `;
    } catch (err) {
        resultDiv.innerHTML = `<p style="color:red;">Error: ${err.message}</p>`;
    }
}

function playAudio(url) {
    const audio = new Audio(url);
    audio.play();
}

function speak(text) {
    const speech = new SpeechSynthesisUtterance(text);
    speechSynthesis.speak(speech);
}
