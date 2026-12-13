(function(){
  'use strict';
  // Public, read-only data from the supplied image and the owner's later instructions.
  // Symbols beyond the 12 month columns are not assigned a month.
  var dividends=[
    ['0056',[1,4,7,10]],['00878',[2,5,8,11]],['00919',[3,6,9,12]],
    ['00929',[1,2,3,4,5,6,7,8,9,10,11,12]],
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
  var body=document.getElementById('rows');
  dividends.forEach(function(entry){
    var ticker=entry[0],months=entry[1];
    var row=document.createElement('tr');
    var heading=document.createElement('th');
    heading.scope='row';heading.textContent=ticker;
    if(uncertain[ticker]){
      var hint=document.createElement('span');
      hint.className='uncertain';hint.textContent='月份待確認';heading.appendChild(hint);
    }
    row.appendChild(heading);
    for(var month=1;month<=12;month++){
      var cell=document.createElement('td');
      if(months.includes(month)){
        cell.className='paid';cell.textContent='＄';
        cell.setAttribute('aria-label',ticker+' '+month+' 月有配息標記');
      }else if(months.length===0){
        cell.className='none';cell.textContent='❌';
        cell.setAttribute('aria-label',ticker+' '+month+' 月來源未標記');
      }
      row.appendChild(cell);
    }
    var yieldCell=document.createElement('td');
    yieldCell.dataset.yieldTicker=ticker;
    yieldCell.textContent='—';
    row.appendChild(yieldCell);
    body.appendChild(row);
  });
  var yieldStatus=document.getElementById('yield-status');
  fetch('https://etfradar.app/data/etf_yields.json',{cache:'no-store'})
    .then(function(response){if(!response.ok)throw new Error('HTTP '+response.status);return response.json();})
    .then(function(result){
      if(!result||!Array.isArray(result.items)||!/^\d{4}-\d{2}-\d{2}$/.test(result.quote_date))throw new Error('配息率資料格式不正確');
      var yields=new Map(result.items.map(function(item){return [item.symbol,item.trailing_yield];}));
      body.querySelectorAll('[data-yield-ticker]').forEach(function(cell){
        var raw=yields.get(cell.dataset.yieldTicker);
        var value=Number(raw);
        if(raw!==null&&raw!==''&&Number.isFinite(value)&&value>=0&&value<=100){
          cell.textContent=value===0?'0%':'約 '+Math.floor(value)+'～'+(Math.floor(value)+1)+'%';
        }
      });
      yieldStatus.innerHTML='近一年配息率＝過去 12 個月實際配息合計 ÷ '+result.quote_date+' 收盤價；資料來源：<a href="https://etfradar.app/yields" target="_blank" rel="noopener noreferrer">ETF 雷達</a>。— 表示目前沒有可核對數值。配息率不等於報酬率。';
    })
    .catch(function(){yieldStatus.textContent='近一年配息率資料暫時無法載入；請稍後再試。';});
})();
