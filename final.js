const storageKey = 'placarQuizState';
const saved = JSON.parse(sessionStorage.getItem(storageKey) || '{}');
const scores = saved.scores || { a: 0, b: 0 };
const names = saved.names || { a: 'Time A', b: 'Time B' };
const $ = (selector) => document.querySelector(selector);

function render() {
  $('#finalNameA').textContent = names.a;
  $('#finalNameB').textContent = names.b;
  $('#finalScoreA').textContent = scores.a;
  $('#finalScoreB').textContent = scores.b;
  const tie = scores.a === scores.b;
  const winner = scores.a > scores.b ? 'a' : 'b';
  if (tie) {
    $('#finalTitle').textContent = 'Deu empate!';
    $('#finalMessage').textContent = 'Ninguém levou torta — os dois times terminaram iguais.';
    document.querySelectorAll('.winner-badge').forEach((badge) => { badge.textContent = 'Empate'; badge.classList.add('tie-badge'); });
  } else {
    const winnerName = winner === 'a' ? names.a : names.b;
    $('#finalTitle').textContent = `${winnerName} venceu!`;
    $('#finalMessage').textContent = `${winnerName} terminou na frente e escapou da torta final.`;
    $(`#finalTeam${winner.toUpperCase()}`).classList.add('winner');
    $(`#finalTeam${winner === 'a' ? 'B' : 'A'} .winner-badge`).textContent = 'Vice-campeão';
  }
}

$('#restartButton').addEventListener('click', () => { sessionStorage.removeItem(storageKey); window.location.href = 'index.html'; });
render();
