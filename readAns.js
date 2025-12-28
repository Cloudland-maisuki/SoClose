let wordList=[];
let wordId={};
async function loadWordList(){
    const response=await fetch('all_words.txt');
    const text=await response.text();
    wordList=text.split(' ');
    wordId=Object.fromEntries(Array.from({length:wordList.length},(_,i)=>[wordList[i],i]));
    cprint('wordList:',wordList,'wordId:',wordId);
}

let correlationList;
let correlationDict;
let correlationListReadable;
async function loadCorrelationList(ansId){
    const response=await fetch(`ans/ans_similarity_${ansId}.bin`);
    const buffer=await response.arrayBuffer();
    correlationList=new Int32Array(buffer);
    correlationDict=Object.fromEntries(Array.from({length:correlationList.length},(_,i)=>[wordList[correlationList[i]],i+1]))
    correlationListReadable=Array.from({length:correlationList.length},(_,i)=>wordList[correlationList[i]]);
    cprint('correlationList of',ansId,':',correlationList);
    cprint('correlationListReadable of',wordList[ansId],':',correlationListReadable);
    cprint('correlationDict of',wordList[ansId],':',correlationDict);
}

async function getServerTime() {
    const response=await fetch(window.location.href,{method:'HEAD'});
    const serverDateString=response.headers.get('date');
    const serverDate=new Date(serverDateString);
    return serverDate;
}

function parseTimeAsDay(serverDate){
    const offsetDate=new Date(serverDate.getTime()-(4*60*60*1000));
    const baseDate=new Date(1980,0,1);
    const diffInMs=offsetDate.getTime()-baseDate.getTime();
    const diffInDays=Math.floor(diffInMs/(1000*60*60*24));
    return diffInDays;
}

async function getAnsFromDate(date=Undefined){
    let serverDate;
    if(date===Undefined)
        serverDate=await getServerDate();
    else
        serverDate=new Date(date);
    const diffInDays=parseTimeAsDay(serverDate);
    cprint('customDate:',customDate,'diffInDays:',diffInDays);
}

