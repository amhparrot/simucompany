// 测试拼音首字母转换功能
function testPinyin() {
    // 获取汉字的拼音首字母 - 从company_search.html中复制的函数
    function getPinyinFirstLetter(str) {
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
            '斯': 's', '联': 'l', '邦': 'b', '储': 'c', '备': 'b', '银': 'y', '行': 'h'
        };
        
        let result = '';
        for (let i = 0; i < str.length; i++) {
            const char = str[i];
            // 检查是否是汉字
            if (char.match(/[\u4e00-\u9fa5]/)) {
                // 如果在映射表中找到，使用映射表中的首字母
                if (pinyinMap[char]) {
                    result += pinyinMap[char];
                } else {
                    // 如果不在映射表中，默认返回空或者原字符
                    result += '';
                }
            } else {
                // 不是汉字，直接使用原字符
                result += char.toLowerCase();
            }
        }
        return result;
    }

    // 测试用例
    const testCases = [
        '幻方', // 应该返回 'hf'
        '正大', // 应该返回 'zd'
        '大概率', // 应该返回 'dgl'
        '上海宽德', // 应该返回 'shkd'
        '晨镒', // 应该返回 'cy'
        '深圳市芊榕私募证券投资基金有限公司', // 应该返回 'szsqrsmzqtzjijyxgs'
        '大概率(北京)私募基金管理有限公司' // 应该返回 'dglbjsmjjtglyxgs'
    ];

    // 运行测试
    console.log('拼音首字母转换测试：');
    testCases.forEach(test => {
        const result = getPinyinFirstLetter(test);
        console.log(`  ${test} → ${result}`);
    });

    // 测试连续字符匹配
    function containsSubsequence(str, chars) {
        // 检查str中是否包含连续的chars
        return str.toLowerCase().includes(chars.toLowerCase());
    }

    console.log('\n连续字符匹配测试：');
    const subseqTests = [
        {str: 'hf', chars: 'hf', expected: true}, // 连续匹配
        {str: 'zd', chars: 'zd', expected: true}, // 连续匹配
        {str: 'dglbj', chars: 'dgl', expected: true}, // 连续匹配
        {str: 'shkd', chars: 'sk', expected: false}, // 不连续
        {str: 'shkd', chars: 'sh', expected: true}, // 连续匹配
        {str: 'shkd', chars: 'kd', expected: true}, // 连续匹配
        {str: 'cy', chars: 'c', expected: true}, // 单字符匹配
        {str: 'cy', chars: 'y', expected: true}, // 单字符匹配
        {str: 'cy', chars: 'cd', expected: false} // 不匹配
    ];

    subseqTests.forEach(({str, chars, expected}) => {
        const result = containsSubsequence(str, chars);
        const status = result === expected ? '✅' : '❌';
        console.log(`  ${str} 包含子序列 ${chars} → ${result} ${status}`);
    });
}

testPinyin();