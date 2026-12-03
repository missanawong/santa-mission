// 題庫：修改後必須同步到 Code.gs 的題庫區並重新部署。ID 不可重複；已開始的活動勿更改題庫。
const BANK = [
{ id:'B1', type:'basic', text:'I make my bed by __________.', options:['myself','yourself','himself','ourselves'], answer:'myself', explanation:'I → myself. Use myself when I do something on my own.', difficulty:'basic'},
{ id:'B2', type:'basic', text:'You carry your lunchbox to school by __________.', context:'Santa is talking to ONE student.', options:['yourself','yourselves','myself','herself'], answer:'yourself', explanation:'You (one person) → yourself.', difficulty:'basic'},
{ id:'B3', type:'basic', text:'He draws a dinosaur by __________.', options:['himself','herself','itself','themselves'], answer:'himself', explanation:'He → himself. Use himself when the subject is he.', difficulty:'basic'},
{ id:'B4', type:'basic', text:'She waters the plants in the garden by __________.', options:['herself','himself','yourself','themselves'], answer:'herself', explanation:'She → herself. Use herself when the subject is she.', difficulty:'basic'},
{ id:'B5', type:'basic', text:'We set the dinner table by __________.', options:['ourselves','themselves','myself','yourselves'], answer:'ourselves', explanation:'We → ourselves. Use ourselves when the subject is we.', difficulty:'basic'},
{ id:'B6', type:'basic', text:'The toy train moves on the track by __________.', options:['itself','himself','themselves','herself'], answer:'itself', explanation:'The toy train = it. It → itself.', difficulty:'basic'},
{ id:'B7', type:'basic', text:'Students, you write your own stories by __________.', options:['yourselves','yourself','ourselves','themselves'], answer:'yourselves', explanation:'You (more than one person) → yourselves.', difficulty:'basic'},
{ id:'B8', type:'basic', text:'My little cousins put on their coats by __________.', options:['themselves','ourselves','himself','yourselves'], answer:'themselves', explanation:'My little cousins = they. They → themselves.', difficulty:'basic'},
{ id:'C1', type:'challenge', text:'No one helps my sister, so she builds the tall tower by __________.', options:['herself','himself','myself','themselves'], answer:'herself', explanation:'My sister = she. She → herself.', difficulty:'medium'},
{ id:'C2', type:'challenge', text:'Why do you and Maya always work on the science project by __________?', options:['yourselves','yourself','themselves','ourselves'], answer:'yourselves', explanation:'You and Maya = you (two people). Use yourselves.', difficulty:'medium'},
{ id:'C3', type:'challenge', text:'Even without a push, the heavy door closes by __________.', options:['itself','herself','themselves','himself'], answer:'itself', explanation:'The heavy door = it. It → itself.', difficulty:'medium'},
{ id:'C4', type:'challenge', text:'My parents are busy, so my brother and I cook dinner by __________.', options:['ourselves','themselves','myself','yourselves'], answer:'ourselves', explanation:'My brother and I = we. We → ourselves.', difficulty:'medium'}
];
