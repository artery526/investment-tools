(function(){
  'use strict';
  var key='investment-tools.etf-dividend-months.v1';
  // Transcribed from the user-provided image. Symbols beyond the 12 month columns are not assigned a month.
  var original=[
    ['56',[1,4,7,10]],['878',[2,5,8,11]],['919',[3,6,9,12]],
    ['00980A',[2,5,8,11]],['00981A',[3,6,9,12]],['00982A',[2,5,8,11]],
    ['00983A',[1]],['00984A',[1,4,7,10]],['00985A',[1]],
    ['00986A',[11]],['00987A',[11]],['00988A',[10]],
    ['00989A',[3,6,9,12]],['00990A',[]],['00991A',[1,7]],
    ['00992A',[1,4,7,10]],['00993A',[1]],['00994A',[3,6,9,12]],
    ['00995A',[1,4,7,10]],['00996A',[1,4,7,10]],['00997A',[1,4,7,10]],
    ['00998A',[3,6,9,12]],['00999A',[3,6,9,12]],
    ['00400A',[1,2,3,4,5,6,7,8,9,10,11,12]],
    ['00401A',[1,2,3,4,5,6,7,8,9,10,11,12]],
    ['00402A',[]],['00403A',[2,5,8,11]]
  ];
  var uncertain={'00990A':true,'00402A':true};
  var rows=document.getElementById('rows');
  var status=document.getElementById('status');
  function clean(data){
    if(!Array.isArray(data)||data.length>500)throw new Error('備份格式不正確');
    var seen=new Set();
    return data.map(function(row){
      if(!row||typeof row.ticker!=='string'||!Array.isArray(row.months))throw new Error('備份格式不正確');
      var ticker=row.ticker.trim().toUpperCase();
      if(!/^[0-9A-Z]{1,16}$/.test(ticker)||seen.has(ticker)||row.months.some(function(m){return !Number.isInteger(m)||m<1||m>12;}))throw new Error('備份包含無效或重複的 ETF 資料');
      seen.add(ticker);
      return {ticker:ticker,months:Array.from(new Set(row.months)).sort(function(a,b){return a-b;})};
    });
  }
  function defaults(){return original.map(function(row){return {ticker:row[0],months:row[1].slice()};});}
  var data;
  try{var saved=localStorage.getItem(key);data=saved===null?defaults():clean(JSON.parse(saved));}
  catch(error){data=defaults();message('已載入圖片原始表格；原有瀏覽器資料無法讀取，請檢查備份。',true);}
  function message(value,error){status.textContent=value;status.classList.toggle('error',!!error);}
  function save(){try{localStorage.setItem(key,JSON.stringify(data));message('已儲存在此瀏覽器');}catch(error){message('無法儲存，請使用「匯出備份」保留資料。',true);}}
  function render(){
    rows.replaceChildren();
    data.forEach(function(row){
      var tr=document.createElement('tr');
      var name=document.createElement('td');
      name.textContent=row.ticker;
      if(uncertain[row.ticker]&&row.months.length===0){var hint=document.createElement('span');hint.className='uncertain';hint.textContent='月份待確認';name.appendChild(document.createElement('br'));name.appendChild(hint);}
      tr.appendChild(name);
      for(var month=1;month<=12;month++){
        var td=document.createElement('td');
        var button=document.createElement('button');
        button.type='button';button.className='month';button.dataset.ticker=row.ticker;button.dataset.month=String(month);
        var selected=row.months.includes(month);
        button.setAttribute('aria-pressed',String(selected));
        button.setAttribute('aria-label',row.ticker+' '+month+' 月'+(selected?'，已標記':'，未標記'));
        button.textContent=selected?'＄':'＋';
        td.appendChild(button);tr.appendChild(td);
      }
      var actions=document.createElement('td');actions.className='actions';
      var remove=document.createElement('button');remove.type='button';remove.className='delete';remove.dataset.remove=row.ticker;remove.textContent='刪除';
      remove.setAttribute('aria-label','刪除 '+row.ticker);actions.appendChild(remove);tr.appendChild(actions);
      rows.appendChild(tr);
    });
  }
  document.getElementById('add-form').addEventListener('submit',function(event){
    event.preventDefault();
    var input=document.getElementById('ticker');var ticker=input.value.trim().toUpperCase();
    if(!/^[0-9A-Z]{1,16}$/.test(ticker)){message('ETF 代碼請輸入 1 至 16 個英文字母或數字。',true);input.focus();return;}
    if(data.some(function(row){return row.ticker===ticker;})){message(ticker+' 已在表格中。',true);input.focus();return;}
    data.push({ticker:ticker,months:[]});save();render();input.value='';input.focus();
  });
  rows.addEventListener('click',function(event){
    var button=event.target.closest('button');if(!button)return;
    if(button.dataset.month){
      var row=data.find(function(item){return item.ticker===button.dataset.ticker;});if(!row)return;
      var month=Number(button.dataset.month);var index=row.months.indexOf(month);
      if(index===-1)row.months.push(month);else row.months.splice(index,1);
      row.months.sort(function(a,b){return a-b;});save();render();
      var replacement=Array.from(rows.querySelectorAll('.month')).find(function(item){return item.dataset.ticker===row.ticker&&item.dataset.month===String(month);});if(replacement)replacement.focus();
    }else if(button.dataset.remove){
      var ticker=button.dataset.remove;
      if(!confirm('確定刪除 '+ticker+'？'))return;
      data=data.filter(function(row){return row.ticker!==ticker;});save();render();
    }
  });
  document.getElementById('export').addEventListener('click',function(){
    var blob=new Blob([JSON.stringify({version:1,rows:data},null,2)],{type:'application/json'});
    var link=document.createElement('a');link.href=URL.createObjectURL(blob);link.download='etf-dividend-months.json';link.click();
    setTimeout(function(){URL.revokeObjectURL(link.href);},1000);
  });
  var file=document.getElementById('import-file');
  document.getElementById('import').addEventListener('click',function(){file.click();});
  file.addEventListener('change',async function(){
    if(!file.files||!file.files[0])return;
    try{
      var parsed=JSON.parse(await file.files[0].text());
      if(!parsed||parsed.version!==1)throw new Error('備份版本不支援');
      var imported=clean(parsed.rows);
      if(!confirm('匯入會覆蓋目前的整張表格，確定繼續？'))return;
      data=imported;save();render();message('備份已匯入並儲存在此瀏覽器');
    }catch(error){message(error.message||'備份無法讀取',true);}
    finally{file.value='';}
  });
  render();
})();
