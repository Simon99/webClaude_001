// 从东汉末年到唐朝的历史时期数据
export const historyPeriods = [
  {
    id: 1,
    year: 184,
    period: "东汉末年",
    title: "黄巾起义",
    description: "黄巾起义爆发，东汉朝廷权威动摇，各地军阀割据形成。",
    territories: [
      { name: "东汉朝廷", color: "#8B4513", regions: "洛阳及周边地区" },
      { name: "各地军阀", color: "#CD853F", regions: "各州郡割据" }
    ],
    majorEvents: "黄巾起义、董卓进京"
  },
  {
    id: 2,
    year: 208,
    period: "东汉末年",
    title: "赤壁之战",
    description: "孙刘联军在赤壁击败曹操，奠定三国鼎立基础。",
    territories: [
      { name: "曹操势力", color: "#4169E1", regions: "北方中原、关中" },
      { name: "孙权势力", color: "#DC143C", regions: "江东六郡" },
      { name: "刘备势力", color: "#32CD32", regions: "荆州部分地区" }
    ],
    majorEvents: "赤壁之战"
  },
  {
    id: 3,
    year: 220,
    period: "三国时期",
    title: "曹魏建立",
    description: "曹丕称帝，建立曹魏，东汉正式灭亡。",
    territories: [
      { name: "曹魏", color: "#4169E1", regions: "北方大部、中原地区" },
      { name: "孙吴", color: "#DC143C", regions: "江东、荆州南部" },
      { name: "蜀汉", color: "#32CD32", regions: "益州、汉中" }
    ],
    majorEvents: "曹丕称帝、蜀汉建立、东吴建国"
  },
  {
    id: 4,
    year: 263,
    period: "三国时期",
    title: "蜀汉灭亡",
    description: "邓艾偷渡阴平，蜀汉后主刘禅投降，蜀汉灭亡。",
    territories: [
      { name: "曹魏", color: "#4169E1", regions: "北方、中原、益州" },
      { name: "孙吴", color: "#DC143C", regions: "江东、荆州" }
    ],
    majorEvents: "蜀汉灭亡"
  },
  {
    id: 5,
    year: 280,
    period: "西晋",
    title: "西晋统一",
    description: "晋武帝司马炎灭吴，结束三国分裂，实现短暂统一。",
    territories: [
      { name: "西晋", color: "#9370DB", regions: "全国统一" }
    ],
    majorEvents: "西晋灭吴、三国归晋"
  },
  {
    id: 6,
    year: 316,
    period: "东晋十六国",
    title: "西晋灭亡",
    description: "匈奴攻陷长安，西晋灭亡，司马睿在建康建立东晋。",
    territories: [
      { name: "东晋", color: "#9370DB", regions: "长江以南" },
      { name: "十六国", color: "#FF8C00", regions: "北方各族政权" }
    ],
    majorEvents: "永嘉之乱、衣冠南渡"
  },
  {
    id: 7,
    year: 383,
    period: "东晋十六国",
    title: "淝水之战",
    description: "东晋谢安指挥，以少胜多击败前秦苻坚，保住南方政权。",
    territories: [
      { name: "东晋", color: "#9370DB", regions: "淮河以南" },
      { name: "前秦等北方政权", color: "#FF8C00", regions: "黄河流域" }
    ],
    majorEvents: "淝水之战、前秦瓦解"
  },
  {
    id: 8,
    year: 420,
    period: "南北朝",
    title: "南北朝开始",
    description: "刘裕建立宋朝（南朝宋），北方北魏统一北方。",
    territories: [
      { name: "南朝", color: "#4682B4", regions: "长江以南" },
      { name: "北魏", color: "#DAA520", regions: "黄河流域及北方" }
    ],
    majorEvents: "南朝宋建立、北魏统一北方"
  },
  {
    id: 9,
    year: 500,
    period: "南北朝",
    title: "南北对峙",
    description: "南朝（梁）与北朝（北魏）对峙，南北文化交流频繁。",
    territories: [
      { name: "南梁", color: "#4682B4", regions: "长江流域" },
      { name: "北魏", color: "#DAA520", regions: "黄河流域、关中、河北" }
    ],
    majorEvents: "北魏孝文帝改革、南朝文化繁荣"
  },
  {
    id: 10,
    year: 581,
    period: "隋朝",
    title: "隋朝建立",
    description: "杨坚建立隋朝，取代北周。",
    territories: [
      { name: "隋朝（北方）", color: "#B8860B", regions: "北方地区" },
      { name: "南陈", color: "#4682B4", regions: "长江以南" }
    ],
    majorEvents: "隋文帝杨坚称帝"
  },
  {
    id: 11,
    year: 589,
    period: "隋朝",
    title: "隋朝统一",
    description: "隋文帝灭陈，结束南北朝分裂，中国再次统一。",
    territories: [
      { name: "隋朝", color: "#B8860B", regions: "全国统一" }
    ],
    majorEvents: "隋灭陈、南北统一"
  },
  {
    id: 12,
    year: 618,
    period: "唐朝",
    title: "唐朝建立",
    description: "李渊建立唐朝，定都长安。",
    territories: [
      { name: "唐朝", color: "#FF6347", regions: "中原及周边地区" },
      { name: "各地割据势力", color: "#FFA07A", regions: "部分边疆地区" }
    ],
    majorEvents: "李渊称帝、唐朝建立"
  },
  {
    id: 13,
    year: 650,
    period: "唐朝",
    title: "贞观之治",
    description: "唐太宗李世民统治时期，政治清明，国力强盛。",
    territories: [
      { name: "唐朝", color: "#FF6347", regions: "全国及西域都护府" }
    ],
    majorEvents: "贞观之治、疆域扩张"
  },
  {
    id: 14,
    year: 700,
    period: "唐朝",
    title: "武周至盛唐",
    description: "武则天时期及唐玄宗开元盛世前期。",
    territories:[
      { name: "唐朝", color: "#FF6347", regions: "疆域达到最大，包括西域、安西四镇" }
    ],
    majorEvents: "武周政权、开元盛世"
  },
  {
    id: 15,
    year: 750,
    period: "唐朝",
    title: "开元盛世",
    description: "唐玄宗统治时期，唐朝国力达到巅峰。",
    territories: [
      { name: "唐朝", color: "#FF6347", regions: "东至朝鲜半岛、西至中亚、北至蒙古、南至越南" }
    ],
    majorEvents: "开元盛世、疆域极盛"
  }
];

// 获取年份范围
export const getYearRange = () => {
  const years = historyPeriods.map(p => p.year);
  return {
    min: Math.min(...years),
    max: Math.max(...years)
  };
};

// 根据年份获取对应的历史时期
export const getPeriodByYear = (year) => {
  // 找到最接近且不大于给定年份的时期
  const sortedPeriods = [...historyPeriods].sort((a, b) => a.year - b.year);
  let selectedPeriod = sortedPeriods[0];

  for (const period of sortedPeriods) {
    if (period.year <= year) {
      selectedPeriod = period;
    } else {
      break;
    }
  }

  return selectedPeriod;
};
