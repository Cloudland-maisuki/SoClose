const input=document.getElementById('input');
const history=document.getElementById('history');
const historyContainer=document.getElementById('historyContainer');
const latestGuess=document.getElementById('latestGuess');
const historyList=document.getElementById('historyList');

const record=[];

class RecordItem{
    constructor(order,word,score){
        this.order=order;
        this.word=word;
        this.score=score;
    }
}

function alreadyInRecord(word){
    for(const recordItem of record)
        if(recordItem.word==word)
            return 1;
    return 0;
}

async function setGameStart(ans){
    if(wordList.length===0)await loadWordList();
    if(typeof(ans)=='string')
        ans=wordId[ans];
    await loadCorrelationList(ans);
    setLatestGuess('Cloudland',correlationDict['cloudland']);
}
setGameStart('foot');

function createElement(tag,className,textContent){
    const element=document.createElement(tag);
    if(className)element.className=className;
    if(textContent)element.textContent=textContent;
    return element;
}

function setLatestGuess(word,score){
    const spanWord=createElement('span','history-word',word);
    const spanScore=createElement('span','history-score',score);
    latestGuess.replaceChildren(spanWord,spanScore);
}

function createHistoryItem(recordItem){
    const historyItem=createElement('li','history-item');
    const spanWord=createElement('span','history-word',recordItem.word);
    const spanScore=createElement('span','history-score',recordItem.score);
    historyItem.replaceChildren(spanWord,spanScore);
    return historyItem;
}

function updateHistoryUI(word,score){
    if(score===undefined)
        setLatestGuess(word,'unexist');
    else if(alreadyInRecord(word)){
        input.value='';
        setLatestGuess(`(${word})`,score);
    }
    else{
        input.value='';
        setLatestGuess(word,score);
        record.push(new RecordItem(record.length,word,score));
        record.sort((a,b)=>a.score-b.score);
        historyList.replaceChildren(...Array.from(
            {length:record.length},
            (_,i)=>createHistoryItem(record[i]))
        );
    }
}

input.addEventListener('keydown',(event)=>{
    if(event.key==='Enter'){
        const word=input.value;
        cprint('guessed:',word,'wordId:',wordId[word],'correlationDict:',correlationDict[word]);
        updateHistoryUI(word,correlationDict[word]);
    }
});