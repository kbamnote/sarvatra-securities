const letters: Record<string,string> = {
  a:'M8 9 Q4 6 2 12 T5 16 Q8 15 9 9 L8 15 Q8 18 11 15',
  b:'M2 16 Q4 0 7 2 Q10 4 3 13 Q9 5 10 11 Q10 17 4 16 L11 15',
  c:'M9 10 Q6 6 3 11 Q0 19 11 15',
  d:'M8 10 Q3 7 2 13 Q1 19 6 15 Q10 9 12 2 L8 15 Q8 18 12 15',
  e:'M1 14 Q9 13 8 10 Q7 7 4 10 Q0 15 4 17 Q7 18 11 15',
  f:'M1 22 Q2 26 5 16 Q7 0 10 2 Q13 4 5 11 M1 11 L11 10',
  g:'M8 10 Q4 7 2 12 Q0 20 6 15 L9 9 Q7 24 3 24 Q-2 23 4 20 L12 15',
  h:'M2 17 L6 2 Q10 0 7 6 L3 14 Q11 4 10 12 L9 16 Q9 18 12 15',
  i:'M4 10 L3 15 Q3 18 8 15 M6 5 l.2 -.3',
  k:'M2 17 L7 2 M4 13 L11 8 M5 13 Q7 19 12 15',
  l:'M2 14 Q12 2 8 2 Q5 1 3 11 Q0 20 9 15',
  n:'M1 16 L4 9 L3 15 Q12 4 10 12 L9 16 Q9 18 13 15',
  o:'M8 9 Q4 7 2 13 Q1 19 6 16 Q10 14 9 10 Q8 9 7 10 Q8 13 12 12',
  p:'M0 24 L5 9 L4 14 Q10 5 11 11 Q12 17 5 16 L12 15',
  r:'M1 16 Q5 11 5 8 Q8 9 10 9 Q5 17 11 15',
  s:'M1 16 L8 8 Q6 11 8 14 Q10 19 3 17 L12 15',
  t:'M3 15 L8 4 M1 10 L11 9 M3 15 Q3 19 11 15',
  u:'M4 9 Q0 18 4 17 Q8 15 10 9 L9 15 Q8 18 13 15',
  v:'M1 10 Q5 6 4 13 Q3 21 9 13 Q12 7 10 9 Q10 12 14 11',
  w:'M2 10 Q0 22 6 15 L8 10 Q6 21 12 15 Q16 7 13 9 Q13 12 16 11',
  R:'M2 17 L6 3 M1 5 Q14 -1 13 6 Q12 10 5 11 L13 17',
  C:'M14 5 Q9 -1 4 5 Q-3 20 12 16',
  P:'M2 17 L7 2 M2 5 Q14 -2 14 5 Q13 12 5 11',
  '.':'M3 16 l.3 -.3'
};

export default function PenNote({text}:{text:string}) {
  let x=2;
  const strokes=Array.from(text,(letter,index)=>{
    const offset=x;
    x+=letter===' '?6:'il.'.includes(letter)?7:'wRCP'.includes(letter)?14:10;
    return letter===' '?null:<path key={index} transform={`translate(${offset} 0)`} d={letters[letter]} pathLength="1"/>;
  });
  return <svg role="img" aria-label={text} viewBox={`0 0 ${x+4} 27`} width={x+4} height="27" className="pen-line">
    <g fill="none" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round">{strokes}</g>
  </svg>;
}
