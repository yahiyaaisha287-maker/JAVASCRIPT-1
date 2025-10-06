function calculateGrade() {
  let sub1 = parseFloat(document.getElementById("sub1").value) || 0;
  let sub2 = parseFloat(document.getElementById("sub2").value) || 0;
  let sub3 = parseFloat(document.getElementById("sub3").value) || 0;
  let sub4 = parseFloat(document.getElementById("sub4").value) || 0;
  let sub5 = parseFloat(document.getElementById("sub5").value) || 0;
  let total = sub1 + sub2 + sub3 + sub4 + sub5;
  let average = total / 5;
  let grade;
  if (average >= 90) {
    grade = "A+";
  } else if (average >= 80) {
    grade = "A";
  } else if (average >= 70) {
    grade = "B";
  } else if (average >= 60) {
    grade = "C";
  } else if (average >= 50) {
    grade = "D";
  } else {
    grade = "F";
  }
  document.getElementById("result").innerHTML = `
    Total Marks: ${total}<br>
    Average Marks: ${average.toFixed(2)}<br>
    Grade: ${grade}
  `;
}