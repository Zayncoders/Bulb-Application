
var light = document.getElementById('light');
var oN = document.getElementById('on');
var ooF = document.getElementById('off');

oN.addEventListener('click', function () {
    light.style.backgroundColor = 'rgb(245, 245, 21)';
    light.style.boxShadow = '0px 0px 60px rgb(245, 245, 21)';
})

ooF.addEventListener('click', function () {
    light.style.backgroundColor = 'rgb(0, 0, 0)';
    light.style.boxShadow = 'none'
})
