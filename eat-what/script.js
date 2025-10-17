const foods = {
  早餐: ["豆腐脑","油条","煎饼果子","豆浆","包子","烧饼","鸡蛋灌饼","胡辣汤","粥",
        "羊肉汤","牛肉汤","丸子汤","豆沫","油茶","菜角","糖糕","油馍头","水煎包",
        "小笼包","蒸饺","馄饨","八宝粥","小米粥","黑米粥","糁汤","烙馍","菜盒"],
  午餐: ["烩面","拉面","盖浇饭","炒面","砂锅","热干面","米线","螺狮粉",
        "卤面","烩菜","糊涂面条","浆面条","焖饼","蒸饺","水饺","刀削面",
        "臊子面","炸酱面","牛肉面","羊肉泡馍","油泼面","酸辣粉","土豆粉",
        "麻辣香锅","黄焖鸡米饭","大盘鸡","酸菜鱼","水煮肉片"],
  晚餐: ["火锅","羊蝎子","铁板烧","卤猪蹄","啤酒鸭","红焖羊肉","铁锅炖","酱大骨",
        "烤全羊","地锅鸡","红烧肘子","清蒸鱼","炒鸡","烤鱼","干锅","小龙虾",
        "烧烤","串串香","麻辣烫","涮牛肚","红烧肉","糖醋里脊","宫保鸡丁",
        "鱼香肉丝","麻婆豆腐","回锅肉","京酱肉丝","锅包肉"],
  小吃: ["炸串","烤面筋","麻辣烫","炸鸡柳","灌汤包","水晶包","凉粉","铁板鱿鱼","手抓饼",
        "花生糕","江米切糕","杏仁茶","炒凉粉","烤冷面","臭豆腐","糖葫芦","棉花糖",
        "爆米花","鸡蛋仔","章鱼小丸子","关东煮","肉夹馍","煎饼果子","鸡蛋灌饼",
        "驴肉火烧","烤红薯","糖炒栗子"]
};

function recommend() {
  generateRecommendation();
  document.getElementById("retryBtn").style.display = "inline-block";
}

function retry() {
  const btn = document.getElementById("retryBtn");
  btn.classList.remove("dice-shake");
  void btn.offsetWidth;
  btn.classList.add("dice-shake");
  generateRecommendation();
}

function generateRecommendation() {
  const meal = document.getElementById("mealType").value;
  const level = parseInt(document.querySelector("input[name='level']:checked").value);
  const list = foods[meal];
  
  const shuffle = arr => arr.sort(() => Math.random() - 0.5);
  const selected = shuffle([...list]).slice(0, level);
  
  const resultDiv = document.getElementById("result");
  resultDiv.classList.remove("flip", "shake");
  void resultDiv.offsetWidth;

  resultDiv.classList.add("flip");
  setTimeout(() => {
    resultDiv.innerHTML = `推荐给你：<br>🍴 ${selected.join("， ")}`;
    resultDiv.classList.add("shake");
  }, 400);
}
