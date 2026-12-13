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
    body.appendChild(row);
  });
})();
