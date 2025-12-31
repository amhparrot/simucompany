const fs = require('fs');

// 读取公司数据文件
const companiesText = fs.readFileSync('/Volumes/mywork/myfile/mycode/tare_project/simuwang_companies_all.txt', 'utf8');
const companies = companiesText.split('\n').filter(line => line.trim() !== '');

// 读取拼音映射表
const htmlContent = fs.readFileSync('/Volumes/mywork/myfile/mycode/tare_project/company_search.html', 'utf8');
const pinyinMapMatch = htmlContent.match(/const\s+pinyinMap\s*=\s*\{(.*?)\};/s);

if (!pinyinMapMatch) {
    console.error('未找到拼音映射表');
    process.exit(1);
}

// 解析拼音映射表
const pinyinMapStr = pinyinMapMatch[1];
const pinyinMap = {};
const entries = pinyinMapStr.match(/'([^']+)':\s*'([^']+)'/g) || [];

entries.forEach(entry => {
    const [, char, pinyin] = entry.match(/'([^']+)':\s*'([^']+)'/);
    pinyinMap[char] = pinyin;
});

// 收集所有汉字
const allChineseChars = new Set();
const missingChars = new Map(); // 字符 -> 出现次数

companies.forEach(company => {
    for (let char of company) {
        if (/[\u4e00-\u9fa5]/.test(char)) {
            allChineseChars.add(char);
            if (!pinyinMap[char]) {
                missingChars.set(char, (missingChars.get(char) || 0) + 1);
            }
        }
    }
});

// 输出结果
console.log(`总共有 ${allChineseChars.size} 个不同的汉字`);
console.log(`映射表中包含 ${Object.keys(pinyinMap).length} 个汉字`);
console.log(`缺少 ${missingChars.size} 个汉字的拼音映射:`);

// 按出现次数排序
const sortedMissingChars = Array.from(missingChars.entries())
    .sort((a, b) => b[1] - a[1]);

sortedMissingChars.forEach(([char, count]) => {
    console.log(`'${char}': '', // 出现 ${count} 次`);
});

// 检查是否有字符被映射为 'i'
console.log('\n检查是否有字符映射为 "i":');
Object.entries(pinyinMap).forEach(([char, pinyin]) => {
    if (pinyin === 'i') {
        console.log(`'${char}': '${pinyin}'`);
    }
});
