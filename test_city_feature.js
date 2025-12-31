// 测试城市名称排除功能的Node.js脚本

// 复制修改后的getPinyinFirstLetter函数
function getPinyinFirstLetter(str) {
    // 常见城市名称列表 - 这些城市名称不参与拼音首字母匹配
    const cityNames = [
        '北京', '上海', '广州', '深圳', '杭州', '成都', '武汉', '重庆',
        '南京', '天津', '苏州', '西安', '长沙', '沈阳', '青岛', '郑州',
        '大连', '宁波', '东莞', '厦门', '福州', '济南', '哈尔滨', '长春',
        '合肥', '昆明', '南昌', '太原', '南宁', '贵阳', '兰州', '乌鲁木齐',
        '石家庄', '呼和浩特', '海口', '西宁', '银川', '拉萨', '香港', '澳门', '台湾'
    ];
    
    // 移除字符串中的城市名称
    let cleanedStr = str;
    cityNames.forEach(city => {
        cleanedStr = cleanedStr.replace(city, '');
    });
    
    // 拼音首字母映射表 - 包含常用汉字的拼音首字母
    const pinyinMap = {
        '幻': 'h', '方': 'f', '正': 'z', '大': 'd', '概': 'g', '上': 's', '海': 'h',
        '宽': 'k', '德': 'd', '晨': 'c', '镒': 'y', '深': 's', '圳': 'z', '市': 's',
        '芊': 'q', '榕': 'r', '私': 's', '募': 'm', '证': 'z', '券': 'q', '投': 't',
        '资': 'z', '基': 'j', '金': 'j', '有': 'y', '限': 'x', '公': 'g', '司': 's',
        '北': 'b', '京': 'j', '管': 'g', '理': 'l', '平': 'p', '安': 'a', '天': 't',
        '桥': 'q', '华': 'h', '夏': 'x', '兴': 'x', '业': 'y', '中': 'z', '信': 'x',
        '建': 'j', '行': 'h', '工': 'g', '农': 'n', '招': 'z', '商': 's', '民': 'm',
        '生': 's', '浦': 'p', '发': 'f', '光': 'g', '大': 'd', '恒': 'h', '丰': 'f',
        '渤': 'b', '海': 'h', '广': 'g', '发': 'f', '浙': 'z', '商': 's', '银': 'y',
        '行': 'h', '交': 'j', '通': 't', '邮': 'y', '储': 'c', '银': 'y', '行': 'h',
        '中': 'z', '国': 'g', '银': 'y', '行': 'h', '人': 'r', '民': 'm', '银': 'y',
        '行': 'h', '开': 'k', '发': 'f', '银': 'y', '行': 'h', '农': 'n', '业': 'y',
        '发': 'f', '展': 'z', '银': 'y', '行': 'h', '进': 'j', '出': 'c', '口': 'k',
        '银': 'y', '行': 'h', '国': 'g', '际': 'j', '信': 'x', '用': 'y', '银': 'y',
        '行': 'h', '中': 'z', '信': 'x', '利': 'l', '丰': 'f', '高': 'g', '盛': 's',
        '美': 'm', '林': 'l', '瑞': 'r', '银': 'y', '星': 'x', '展': 'z', '东': 'd',
        '亚': 'y', '日': 'r', '本': 'b', '东': 'd', '京': 'j', '三': 's', '菱': 'l',
        '友': 'y', '利': 'l', '住': 'z', '友': 'y', '三': 's', '井': 'j', '巴': 'b',
        '克': 'k', '莱': 'l', '银': 'y', '行': 'h', '摩': 'm', '根': 'g', '士': 's',
        '丹': 'd', '利': 'l', '花': 'h', '旗': 'q', '银': 'y', '行': 'h', '法': 'f',
        '国': 'g', '兴': 'x', '业': 'y', '银': 'y', '行': 'h', '德': 'd', '意志': 'y',
        '银': 'y', '行': 'h', '意': 'y', '大': 'd', '利': 'l', '联': 'l', '合': 'h',
        '信': 'x', '用': 'y', '银': 'y', '行': 'h', '西': 'x', '班': 'b', '牙': 'y',
        '桑': 's', '坦': 't', '德': 'd', '尔': 'e', '银': 'y', '行': 'h', '荷': 'h',
        '兰': 'l', '国': 'g', '际': 'j', '集': 'j', '团': 't', '银': 'y', '行': 'h',
        '瑞': 'r', '士': 's', '银': 'y', '行': 'h', '瑞': 'r', '士': 's', '联': 'l',
        '合': 'h', '银': 'y', '行': 'h', '澳': 'a', '大': 'd', '利': 'l', '亚': 'y',
        '国': 'g', '民': 'm', '银': 'y', '行': 'h', '加': 'j', '拿': 'n', '大': 'd',
        '皇': 'h', '家': 'j', '银': 'y', '行': 'h', '新': 'x', '加': 'j', '坡': 'p',
        '星': 'x', '展': 'z', '银': 'y', '行': 'h', '韩': 'h', '国': 'g', '产': 'c',
        '业': 'y', '银': 'y', '行': 'h', '韩': 'h', '国': 'g', '友': 'y', '利': 'l',
        '银': 'y', '行': 'h', '印': 'y', '度': 'd', '信': 'x', '实': 's', '银': 'y',
        '行': 'h', '印': 'y', '度': 'd', '国': 'g', '民': 'm', '银': 'y', '行': 'h',
        '巴': 'b', '西': 'x', '国': 'g', '家': 'j', '经': 'j', '济': 'j', '社': 's',
        '会': 'h', '发': 'f', '展': 'z', '银': 'y', '行': 'h', '俄': 'e', '罗': 'l',
        '斯': 's', '联': 'l', '邦': 'b', '储': 'c', '备': 'b', '银': 'y', '行': 'h',
        // 公司名称中常用的汉字
        '融': 'r', '容': 'r', '国': 'g', '时': 's', '产': 'c', '郑': 'z', '州': 'z',
        '静': 'j', '水': 's', '泉': 'q', '瑞': 'r', '裕': 'y', '厦': 'x', '门': 'm',
        '千': 'q', '石': 's', '红': 'h', '溪': 'x', '湾': 'w', '重': 'c', '庆': 'q',
        '恒': 'h', '泽': 'z', '睿': 'r', '轩': 'x', '泰': 't', '福': 'f', '州': 'z',
        '市': 's', '恒': 'h', '泽': 'z', '轩': 'x', '泰': 't', '青': 'q', '岛': 'd',
        '闻': 'w', '迦': 'j', '宝': 'b', '弘': 'h', '景': 'j', '珞': 'l', '珈': 'j',
        '方': 'f', '圆': 'y', '扬': 'y', '州': 'z', '甬': 'y', '维': 'w', '引': 'y',
        '橡': 'x', '杉': 's', '执': 'z', '盈': 'y', '创': 'c', '煦': 'x', '朗': 'l',
        '国': 'g', '标': 'b', '隽': 'j', '贤': 'x', '道': 'd', '谊': 'y', '涛': 't',
        '璞': 'p', '天': 't', '瑞': 'r', '万': 'w', '合': 'h', '鼎': 'd', '山': 's',
        '九': 'j', '章': 'z', '桥': 'q', '天': 't', '下': 'x', '屯': 't', '蒙': 'm', '百': 'b',
        '歌': 'g', '安': 'a', '贤': 'x', '复': 'f', '驰': 'c', '雸': 'a', '昇': 's',
        '华': 'h', '舟': 'z', '合': 'h', '一': 'y', '五': 'w', '洲': 'z', '远': 'y',
        '希': 'x', '意': 'y', '定': 'd', '泽': 'z', '恒': 'h', '晴': 'q', '信': 'x',
        '君': 'j', '和': 'h', '瑞': 'r', '扬': 'y', '卿': 'q', '云': 'y', '同': 't',
        '花': 'h', '顺': 's', '人': 'r', '工': 'g', '智': 'z', '能': 'n', '倍': 'b',
        '易': 'y', '雷': 'l', '钧': 'j', '南': 'n', '中': 'z', '宏': 'h', '恩': 'e',
        '汇': 'h', '达': 'd', '江': 'j', '西': 'x', '省': 's', '红': 'h', '石': 's',
        '前': 'q', '海': 'h', '线': 'x', '冲': 'c', '国': 'g', '能': 'n', '中': 'z',
        '伦': 'l', '融': 'r', '汇': 'h', '关': 'g', '键': 'j', '点': 'd', '如': 'r',
        '贝': 'b', '武': 'w', '汉': 'h', '摩': 'm', '根': 'g', '汉': 'h', '金': 'j',
        '巨': 'j', '牛': 'n', '中': 'z', '贤': 'x', '橙': 'c', '翼': 'y', '量': 'l',
        '宇': 'y', '汕': 's', '头': 't', '六': 'l', '屏': 'p', '利': 'l', '道': 'd',
        '达': 'd', '怡': 'y', '康': 'k', '恒': 'h', '富': 'f', '远': 'y', '景': 'j',
        '鹏': 'p', '辉': 'h', '和': 'h', '顺': 's', '天': 't', '成': 'c', '嘉': 'j',
        '兴': 'x', '鑫': 'x', '扬': 'y', '马': 'm', '里': 'l', '奥': 'a', '共': 'g',
        '青': 'q', '城': 'c', '蕴': 'y', '沣': 'f', '华': 'h', '尔': 'e', '冠': 'g',
        '群': 'q', '卓': 'z', '越': 'y', '汉': 'h', '明': 'm', '熵': 's', '策': 'c',
        '美': 'm', '求': 'q', '真': 'z', '明': 'm', '丞': 'c', '天': 't', '盈': 'y',
        '百': 'b', '慧': 'h', '陕': 's', '西': 'x', '磐': 'p', '石': 's', '舜': 's',
        '耕': 'g', '天': 't', '禾': 'h', '觅': 'm', '得': 'd', '元': 'y', '康': 'k',
        '久': 'j', '泰': 't', '河': 'h', '南': 'n', '福': 'f', '建': 'j', '晋': 'j',
        '江': 'j', '远': 'y', '志': 'z', '博': 'b', '奥': 'a', '南': 'n', '点': 'd',
        '金': 'j', '学': 'x', '添': 't', '笙': 's', '景': 'j', '盛': 's', '谷': 'g',
        '白': 'b', '鹭': 'l', '禄': 'l', '格': 'g', '舱': 'c', '石': 's', '铭': 'm',
        '箭': 'j', '万': 'w', '得': 'd', '富': 'f', '亦': 'y', '赋': 'f', '宁': 'n',
        '夏': 'x', '白': 'b', '妤': 'y', '海': 'h', '金': 'j', '裕': 'y', '丰': 'f',
        '惠': 'h', '达': 'd', '益': 'y', '沣': 'f', '成': 'c', '中': 'z', '潞': 'l',
        '福': 'f', '银': 'y', '量': 'l', '化': 'h', '度': 'd', '辉': 'h', '相': 'x', '龙': 'l',
        '悦': 'y', '湾': 'w', '景': 'j', '卓': 'z', '润': 'r', '静': 'j', '山': 's',
        '九': 'j', '天': 't', '朋': 'p', '元': 'y', '富': 'f', '灵': 'l', '郡': 'j',
        '睿': 'r', '川': 'c', '邦': 'b', '政': 'z', '博': 'b', '昀': 'y', '驷': 's',
        '马': 'm', '鼎': 'd', '实': 's', '映': 'y', '开': 'k', '拔': 'b', '萃': 'c',
        '臻': 'z', '远': 'y', '领': 'l', '市': 's', '行': 'h', '元': 'y', '贞': 'z',
        '铭': 'm', '至': 'z', '慧': 'h', '金': 'j', '缘': 'y', '百': 'b', '重': 'c',
        '星': 'x', '旭': 'x', '佳': 'j', '诚': 'c', '趋': 'q', '势': 's', '特': 't',
        '利': 'l', '加': 'j', '汉': 'h', '华': 'h', '菱': 'l', '叙': 'x', '鑫': 'x',
        '佳': 'j', '盛': 's', '润': 'r', '达': 'd', '信': 'x', '合': 'h', '鸿': 'h',
        '濛': 'm', '中': 'z', '盈': 'y', '盛': 's', '泰': 't', '顺': 's', '沣': 'f',
        '港': 'g', '信': 'x', '铭': 'm', '涛': 't', '泓': 'h', '大': 'd',
        // 高频出现的汉字拼音映射
        '伙': 'h', '企': 'q', '杭': 'h', '心': 'x', '股': 'g', '波': 'b', '珠': 'z', '任': 'r', '责': 'z', '源': 'y',
        '湖': 'h', '苏': 's', '财': 'c', '权': 'q', '阳': 'y', '长': 'c', '都': 'd', '津': 'j', '聚': 'j', '世': 's',
        '晟': 's', '份': 'f', '横': 'h', '琴': 'q', '永': 'y', '赢': 'y', '询': 'x', '乾': 'q', '咨': 'z', '熙': 'x',
        '区': 'q', '亿': 'y', '众': 'z', '普': 'p', '锦': 'j', '科': 'k', '诺': 'n', '思': 's', '腾': 't', '保': 'b',
        '致': 'z', '善': 's', '胜': 's', '朴': 'p', '凯': 'k', '知': 'z', '厚': 'h', '技': 'j', '荣': 'r', '文': 'w',
        // 新增常用字映射
        '阿': 'a', '里': 'l', '巴': 'b', '马': 'm', '腾': 't', '讯': 'x', '科': 'k', '技': 'j', '有': 'y', '限': 'x',
        '公': 'g', '司': 's', '网': 'w', '络': 'l', '电': 'd', '脑': 'n', '软': 'r', '件': 'j', '信': 'x', '息': 'x',
        '服': 'f', '务': 'w', '管': 'g', '理': 'l', '投': 't', '资': 'z', '发': 'f', '展': 'z', '创': 'c', '业': 'y'
    };
    
    let result = '';
    for (let i = 0; i < cleanedStr.length; i++) {
        const char = cleanedStr[i];
        // 检查是否是汉字
        if (char.match(/[\u4e00-\u9fa5]/)) {
            // 如果在映射表中找到，使用映射表中的首字母
            if (pinyinMap[char]) {
                result += pinyinMap[char];
            } else {
                // 如果不在映射表中，忽略该字符
                result += '';
            }
        } else {
            // 不是汉字，忽略该字符
            result += '';
        }
    }
    return result;
}

// 复制相关辅助函数
function containsSubsequence(str, chars) {
    return str.toLowerCase().includes(chars.toLowerCase());
}

// 测试1: 验证城市名称被正确移除
function testCityRemoval() {
    console.log('=== 测试1: 验证城市名称被正确移除 ===');
    const testCases = [
        { input: '北京幻方资产管理有限公司', expected: '幻方资产管理有限公司', description: '移除"北京"' },
        { input: '上海正大投资有限公司', expected: '正大投资有限公司', description: '移除"上海"' },
        { input: '杭州阿里巴巴网络技术有限公司', expected: '阿里巴巴网络技术有限公司', description: '移除"杭州"' },
        { input: '深圳腾讯计算机系统有限公司', expected: '腾讯计算机系统有限公司', description: '移除"深圳"' },
        { input: '广州网易计算机系统有限公司', expected: '网易计算机系统有限公司', description: '移除"广州"' },
        { input: '北京上海杭州科技有限公司', expected: '科技有限公司', description: '移除多个城市' }
    ];

    const cityNames = [
        '北京', '上海', '广州', '深圳', '杭州', '成都', '武汉', '重庆',
        '南京', '天津', '苏州', '西安', '长沙', '沈阳', '青岛', '郑州',
        '大连', '宁波', '东莞', '厦门', '福州', '济南', '哈尔滨', '长春',
        '合肥', '昆明', '南昌', '太原', '南宁', '贵阳', '兰州', '乌鲁木齐',
        '石家庄', '呼和浩特', '海口', '西宁', '银川', '拉萨', '香港', '澳门', '台湾'
    ];

    let passed = 0;
    let total = testCases.length;

    testCases.forEach(testCase => {
        let cleanedStr = testCase.input;
        cityNames.forEach(city => {
            cleanedStr = cleanedStr.replace(city, '');
        });
        const testPassed = cleanedStr === testCase.expected;
        if (testPassed) passed++;
        console.log(`${testCase.description}: ${testPassed ? '✓ 通过' : `✗ 失败: 期望 "${testCase.expected}", 实际 "${cleanedStr}"`}`);
    });

    console.log(`测试1总结: ${passed}/${total} 个测试通过\n`);
    return passed === total;
}

// 测试2: 验证城市拼音查询不再匹配
function testCityQueries() {
    console.log('=== 测试2: 验证城市拼音查询不再匹配 ===');
    const testCases = [
        { company: '北京幻方资产管理有限公司', query: 'bj', shouldMatch: false, description: '"bj"不应匹配"北京幻方"' },
        { company: '上海正大投资有限公司', query: 'sh', shouldMatch: false, description: '"sh"不应匹配"上海正大"' },
        { company: '杭州阿里巴巴网络技术有限公司', query: 'hz', shouldMatch: false, description: '"hz"不应匹配"杭州阿里"' },
        { company: '深圳腾讯计算机系统有限公司', query: 'sz', shouldMatch: false, description: '"sz"不应匹配"深圳腾讯"' },
        { company: '广州网易计算机系统有限公司', query: 'gz', shouldMatch: false, description: '"gz"不应匹配"广州网易"' },
        { company: '北京上海科技有限公司', query: 'bj', shouldMatch: false, description: '"bj"不应匹配"北京上海科技"' }
    ];

    let passed = 0;
    let total = testCases.length;

    testCases.forEach(testCase => {
        const pinyin = getPinyinFirstLetter(testCase.company);
        const matches = containsSubsequence(pinyin, testCase.query);
        const testPassed = matches === testCase.shouldMatch;
        if (testPassed) passed++;
        console.log(`${testCase.description}: ${testPassed ? '✓ 通过' : `✗ 失败: 拼音="${pinyin}", 查询="${testCase.query}", 匹配结果=${matches}`}`);
    });

    console.log(`测试2总结: ${passed}/${total} 个测试通过\n`);
    return passed === total;
}

// 测试3: 验证其他查询仍然正常工作
function testOtherQueries() {
    console.log('=== 测试3: 验证其他查询仍然正常工作 ===');
    const testCases = [
        { company: '北京幻方资产管理有限公司', query: 'hf', shouldMatch: true, description: '"hf"应匹配"北京幻方"' },
        { company: '上海正大投资有限公司', query: 'zd', shouldMatch: true, description: '"zd"应匹配"上海正大"' },
        { company: '杭州阿里巴巴网络技术有限公司', query: 'al', shouldMatch: true, description: '"al"应匹配"杭州阿里"' },
        { company: '深圳腾讯计算机系统有限公司', query: 'tx', shouldMatch: true, description: '"tx"应匹配"深圳腾讯"' },
        { company: '北京上海杭州科技有限公司', query: 'kj', shouldMatch: true, description: '"kj"应匹配"北京上海杭州科技"' },
        { company: '幻方量化投资管理有限公司', query: 'hflh', shouldMatch: true, description: '"hflh"应匹配"幻方量化"' },
        { company: '浙江九章资产管理有限公司', query: 'jzzc', shouldMatch: true, description: '"jzzc"应匹配"九章资产"' }
    ];

    let passed = 0;
    let total = testCases.length;

    testCases.forEach(testCase => {
        const pinyin = getPinyinFirstLetter(testCase.company);
        const matches = containsSubsequence(pinyin, testCase.query);
        const testPassed = matches === testCase.shouldMatch;
        if (testPassed) passed++;
        console.log(`${testCase.description}: ${testPassed ? '✓ 通过' : `✗ 失败: 拼音="${pinyin}", 查询="${testCase.query}", 匹配结果=${matches}`}`);
    });

    console.log(`测试3总结: ${passed}/${total} 个测试通过\n`);
    return passed === total;
}

// 运行所有测试
function runAllTests() {
    console.log('开始测试城市名称排除功能\n');
    
    const test1Passed = testCityRemoval();
    const test2Passed = testCityQueries();
    const test3Passed = testOtherQueries();
    
    const allTestsPassed = test1Passed && test2Passed && test3Passed;
    
    console.log('=== 最终测试结果 ===');
    console.log(`所有测试 ${allTestsPassed ? '✓ 通过' : '✗ 失败'}`);
    
    return allTestsPassed;
}

// 执行测试
runAllTests();
