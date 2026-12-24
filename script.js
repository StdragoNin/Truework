function openCard(card) {
  let front = card.querySelector('.card-front');
  let back = card.querySelector('.card-back');

  if (back.style.display == 'block') {
    back.style.display = 'none';
    front.style.display = 'block';
  } else {
    front.style.display = 'none';
    back.style.display = 'block';
  }
}

function checkTest() {
  let a = 0;
  let b = 0;
  let c = 0;

  let q1 = document.getElementsByName('q1');
  if (q1[0].checked) a = a + 1;
  if (q1[1].checked) b = b + 1;
  if (q1[2].checked) c = c + 1;

  let q2 = document.getElementsByName('q2');
  if (q2[0].checked) a = a + 1;
  if (q2[1].checked) b = b + 1;
  if (q2[2].checked) c = c + 1;

  let q3 = document.getElementsByName('q3');
  if (q3[0].checked) a = a + 1;
  if (q3[1].checked) b = b + 1;
  if (q3[2].checked) c = c + 1;

  let q4 = document.getElementsByName('q4');
  if (q4[0].checked) a = a + 1;
  if (q4[1].checked) b = b + 1;
  if (q4[2].checked) c = c + 1;

  let q5 = document.getElementsByName('q5');
  if (q5[0].checked) a = a + 1;
  if (q5[1].checked) b = b + 1;
  if (q5[2].checked) c = c + 1;

  if (a + b + c < 5) {
    alert('Ответь на все вопросы!');
    return;
  }

  let good = '';
  let bad = '';

  if (a >= b && a >= c) {
    good = 'AI-инженер, Аналитик данных, Кибербезопасник. Ты готов долго сидеть за компом и решать сложные задачи.';
    bad = 'Турагент, Оператор колл-центра (слишком много общения).';
  } else if (b >= a && b >= c) {
    good = 'Инженер-робототехник, Специалист по этике ИИ. У тебя склонность к стабильности и анализу.';
    bad = 'Профессии, где нужно постоянно общаться с людьми (Копирайтер).';
  } else {
    good = 'Специалист по клиентскому опыту, Управленец проектами. У тебя склонность к общению и движению.';
    bad = 'Программист, Тестировщик (сидеть 12 часов за компом — пытка).';
  }

  document.getElementById('quizForm').style.display = 'none';
  document.getElementById('goodText').innerText = good;
  document.getElementById('badText').innerText = bad;
  document.getElementById('resultBox').style.display = 'block';
}

function restartTest() {
  document.getElementById('quizForm').reset();
  document.getElementById('resultBox').style.display = 'none';
  document.getElementById('quizForm').style.display = 'block';
}
