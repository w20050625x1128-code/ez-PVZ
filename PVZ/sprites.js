//获取游戏容器<div>
var container = document.getElementById('container');

function plantPosition(plant){
	var top = plant.offsetTop; //取得当前的top
	if (top < 0 || top > 495) { //栏杆和石头不能种植
		container.removeChild(plant); 
		return false; //后面代码就不进行了
	}
	if(plant.type==7){
		if (top >= 0 && top <= 95) //规范种植位置
		{
			plant.style.top = '80px';
			plant.route = 0; //第一条道
		} else if (top > 95 && top <= 195) {
			plant.style.top = '180px';
			plant.route = 1; //第二条道
		} else if (top > 195 && top <= 295) {
			plant.style.top = '280px';
			plant.route = 2; //第三条道
		} else if (top > 295 && top <= 395) {
			plant.style.top = '380px';
			plant.route = 3; //第四条道
		} else if (top > 395 && top <= 495) {
			plant.style.top = '480px';
			plant.route = 4; //第五条道
		}
		return true;
	}
	else{
	if (top >= 0 && top <= 95) //规范种植位置
	{
		plant.style.top = '90px';
		plant.route = 0; //第一条道
	} else if (top > 95 && top <= 195) {
		plant.style.top = '190px';
		plant.route = 1; //第二条道
	} else if (top > 195 && top <= 295) {
		plant.style.top = '290px';
		plant.route = 2; //第三条道
	} else if (top > 295 && top <= 395) {
		plant.style.top = '390px';
		plant.route = 3; //第四条道
	} else if (top > 395 && top <= 495) {
		plant.style.top = '490px';
		plant.route = 4; //第五条道
	}
	return true;
	}
}

function plantNut(plant){
	var top = plant.offsetTop; //取得当前的top
	if (top < 0 || top > 495) { //栏杆和石头不能种植
		container.removeChild(plant); 
		return false; //后面代码就不进行了
	}
	if (top >= 0 && top <= 95) //规范种植位置
	{
		plant.style.top = '50px';
		plant.route = 0; //第一条道
	} else if (top > 95 && top <= 195) {
		plant.style.top = '150px';
		plant.route = 1; //第二条道
	} else if (top > 195 && top <= 295) {
		plant.style.top = '250px';
		plant.route = 2; //第三条道
	} else if (top > 295 && top <= 395) {
		plant.style.top = '350px';
		plant.route = 3; //第四条道
	} else if (top > 395 && top <= 495) {
		plant.style.top = '450px';
		plant.route = 4; //第五条道
	}
	return true;
}

function createChomper(type,onclick){
	var chomper=document.createElement('img');
	if(type==8){
		chomper.src='images/Chomper.gif';
		chomper.blood=600;
		chomper.situ=0;
	}
	chomper.type=type;
	chomper.style.position='absolute';
	chomper.attack = [];
	document.oncontextmenu = function(e) {
		e.preventDefault(); //阻止默认效果（此处即右键菜单效果）
	};
	document.onmousemove = function(e) { //拖拽跟随光标（鼠标）移动
		chomper.style.left = e.x - 40 + 'px'; //当前光标所在x坐标
		chomper.style.top = e.y - 40 + 'px'; //当前光标所在y坐标
	};
	document.onmousedown=function(e){
		document.onmousedown=null;
		document.onmousemove=null;
		if(e.button==2){
			container.removeChild(chomper);
		}else if(e.button==0){
			if(plantNut(chomper)){
				onclick(chomper);
			}
		}
	}
	container.appendChild(chomper);
	return chomper;
}

function createTallnut(type,onclick){
	var tallnut=document.createElement('img');
	if(type==6){
		tallnut.src='images/TallNut.gif';
		tallnut.blood=3000;
	}
	tallnut.type=type;
	tallnut.style.position='absolute';
	tallnut.attacks = [];
	document.oncontextmenu = function(e) {
		e.preventDefault(); //阻止默认效果（此处即右键菜单效果）
	};
	document.onmousemove = function(e) { //拖拽跟随光标（鼠标）移动
		tallnut.style.left = e.x - 40 + 'px'; //当前光标所在x坐标
		tallnut.style.top = e.y - 40 + 'px'; //当前光标所在y坐标
	};
	document.onmousedown=function(e){
		document.onmousedown=null;
		document.onmousemove=null;
		if(e.button==2){
			container.removeChild(tallnut);
		}else if(e.button==0){
			if(plantNut(tallnut)){
				onclick(tallnut);
			}
		}
	}
	container.appendChild(tallnut);
	return tallnut;
}


function createBomb(type,onclick){
	var bomb = document.createElement('img');
	if(type==5){//火焰辣椒
		bomb.src='images/Jalapeno.gif';
		
	}
	bomb.type=type;//类型赋值
	bomb.style.position='absolute';//定位
	
	document.oncontextmenu = function(e) {
		e.preventDefault(); //阻止默认效果（此处即右键菜单效果）
	};
	document.onmousemove = function(e) { //拖拽跟随光标（鼠标）移动
		bomb.style.left = e.x - 40 + 'px'; //当前光标所在x坐标
		bomb.style.top = e.y - 40 + 'px'; //当前光标所在y坐标
	};
	//对整个网页生效，0是左键，1是滑轮，2是右键
	document.onmousedown = function(e) { //点击鼠标
		document.onmousedown = null; //去掉本次的按键效果
		document.onmousemove = null; //去掉本次光标跟随效果
		if (e.button == 2) { //右键
			container.removeChild(bomb); //
		} else if (e.button == 0) { //左键
			if(plantPosition(bomb)){
				onclick(bomb); //onclick回调函数，bomb回调参数
			}
		}
	}
	container.appendChild(bomb); //把豌豆射手添加到容器
	return bomb;
}

function createPeashooter(type,onclick) { //onclick要求传入一个函数
	var peashooter = document.createElement('img');
	if(type==1){
	peashooter.src = 'images/Peashooter.gif';
	peashooter.blood = 500;
	}
	else if(type==2){
		peashooter.src = 'images/SnowPea.gif';
		peashooter.blood = 500;
	}
	else if(type==3){
		peashooter.src = 'images/Repeater.gif';
		peashooter.blood = 500;
	}
	else if(type==4){
		peashooter.src='images/SunFlower.gif';
		peashooter.blood = 500;
	}
	else if(type==7){
		peashooter.src='images/GatlingPea.gif';
		peashooter.blood = 500;
	}
	peashooter.type=type;//把类型赋值给peashooter
	
	
	peashooter.style.position = 'absolute'; //定位
	peashooter.attack = []; //记录哪些僵尸在攻击植物
	document.oncontextmenu = function(e) {
		e.preventDefault(); //阻止默认效果（此处即右键菜单效果）
	};
	document.onmousemove = function(e) { //拖拽跟随光标（鼠标）移动
		peashooter.style.left = e.x - 40 + 'px'; //当前光标所在x坐标
		peashooter.style.top = e.y - 40 + 'px'; //当前光标所在y坐标
	};
	//对整个网页生效，0是左键，1是滑轮，2是右键
	document.onmousedown = function(e) { //点击鼠标
		document.onmousedown = null; //去掉本次的按键效果
		document.onmousemove = null; //去掉本次光标跟随效果
		if (e.button == 2) { //右键
			container.removeChild(peashooter); //让豌豆射手消失
		} else if (e.button == 0) { //左键
			if(plantPosition(peashooter)){
				onclick(peashooter); //onclick回调函数，peashooter回调参数
			}
		}
	}
	container.appendChild(peashooter); //把豌豆射手添加到容器
	return peashooter;
}

function createSun(sunflower,code,disapper){
	var sun = document.createElement('img');
	sun.src='images/Sun.gif';
	sun.style.position='absolute';
	sun.style.left=sunflower.offsetLeft+'px';
	sun.style.top=sunflower.offsetTop+'px';
	sun.code = new Date().getTime()+'sun'+code;//保证数组中每一个太阳的编码是唯一的不重复的
	sun.step=function(){
		if(sun.offsetTop>-100){
			sun.style.top=sun.offsetTop-4+'px';
		}
		else {
			disapper(sun);//这个太阳消失
			
		}
	}
	container.appendChild(sun);
	return sun;
}


									//disappear是一个函数
function createBullet(peashooter, code, disappear) {
	var bullet = document.createElement('img');
	if(peashooter.type==2){//寒冰射手子弹
		bullet.src='images/SnowBullet.gif';
	}
	else{//普通射手或双发射手或机枪射手
	bullet.src = 'images/Bullet.gif';
	}
	bullet.type=peashooter.type;//子弹类型与射手类型一致
	bullet.route = peashooter.route; //子弹与豌豆射手在一条道上
	bullet.code = new Date().getTime() + 'bullet' + code; //new Date().getTime()用来获得当前时间的时间戳，不断变大
	bullet.style.position = 'absolute';
	bullet.style.left = peashooter.offsetLeft + 35 + 'px';
	if(peashooter.type==7)
	{
		bullet.style.top = peashooter.offsetTop + 10 + 'px';
	}
	else{
	bullet.style.top = peashooter.offsetTop + 'px';
	}
	
	bullet.step = function() {
		//endsWith()函数用来判断以什么为结尾
		if (bullet.src.endsWith('Bullet.gif') && bullet.offsetLeft < 1000) { //是一个完整子弹且子弹没有飞出画面时持续移动
			bullet.style.left = bullet.offsetLeft + 4 + 'px';
		} else { //子弹击中僵尸碎了  或者飞出1000像素之外   则子弹消失
			disappear(bullet); //回调函数（回调参数）
		}
	}
	container.appendChild(bullet); //加入游戏容器
	return bullet;
}
//创建僵尸---创建一个图片---把图片添加进游戏容器
function createZombie(id,gameover) { //僵尸id
	var zombie = document.createElement('img'); //创建图片
	//僵尸的类型按比例随机
	zombie.status = parseInt(Math.random()*6);//随机数0，1，2，3，4，5
	zombie.id = id; //每个标签都有id
	if(zombie.status==0||zombie.status==1||zombie.status==2){//if条件也可写为([0,1,2].indexOf(zombie.status)!=-1)
		zombie.src='images/Zombie.gif';//随机数为0，1，2时是普通僵尸
		zombie.blood=9;//普通僵尸9点血
	}
	else if(zombie.status==5){
		zombie.src='images/BucketheadZombie.gif';//随机数为5，生成铁桶僵尸
		zombie.blood=49;
	}
	else{//还剩2个数，为路障僵尸
		zombie.src='images/ConeheadZombie.gif';
		zombie.blood=29;
	}
	
	
	
	zombie.style.position = 'absolute'; //定位
	zombie.route = parseInt(Math.random() * 5); //0,1,2,3,4随机数下标
	zombie.style.top = [30, 130, 230, 330, 430][zombie.route] + 'px';
	zombie.style.left = '900px';
	zombie.counter = 0; //计数器
	zombie.style.zIndex=10;
	zombie.speed = 2;//僵尸初始化速度为2
	zombie.step = function() { //走步函数
		zombie.counter++;
		if (zombie.counter < 10) {
			return; //每10个数走一步
		}
		zombie.counter = 0; //计数清零
		if (zombie.src.endsWith('Zombie.gif') && zombie.offsetLeft > -200) { //必须是走路僵尸才能走
			zombie.style.left = zombie.offsetLeft - zombie.speed + 'px'; //步长
		}
		if(zombie.offsetLeft<-150){//僵尸走进房子
			gameover();//回调gameover函数
			
		}
	};
	container.appendChild(zombie); //添加僵尸
	return zombie;
}

function createHead(zombie) {
	var head = document.createElement('img');
	head.src = 'images/ZombieHead.gif';
	head.style.position = 'absolute';
	head.style.left = zombie.offsetLeft + 40 + 'px';
	head.style.top = zombie.offsetTop + 'px';
	container.appendChild(head);
	return head;
}