import asyncio
import json
import time
import random
from playwright.async_api import async_playwright

async def fetch_all_companies():
    """直接调用API获取所有452页的公司数据"""
    
    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=False)
        page = await browser.new_page()
        
        print('=== 步骤1: 访问第一页获取初始cookie ===')
        await page.goto('https://dc.simuwang.com/gsph/a1', wait_until='networkidle')
        await page.wait_for_timeout(3000)
        
        print('=== 步骤2: 移除登录弹窗 ===')
        await page.evaluate('''() => {
            const overlays = document.querySelectorAll('[class*="fixed"], [class*="overlay"], [class*="modal"], [class*="popup"]');
            overlays.forEach(el => {
                const style = window.getComputedStyle(el);
                if (style.position === 'fixed' && style.zIndex > 100) {
                    el.remove();
                }
            });
        }''')
        
        print('=== 步骤3: 开始爬取所有452页 ===')
        all_companies = []
        total_pages = 452
        failed_pages = []
        
        for page_num in range(1, total_pages + 1):
            print(f'\n=== 正在获取第 {page_num}/{total_pages} 页数据 ===')
            
            api_url = f'https://sppwapi.simuwang.com/sun/company/collections?page={page_num}&size=20&condition=%7B%22company_type%22:%221%22%7D&sort_name&pool_type=1'
            
            max_retries = 3
            success = False
            
            for attempt in range(max_retries):
                try:
                    response = await page.evaluate(f'''async () => {{
                        try {{
                            const response = await fetch("{api_url}", {{
                                method: 'GET',
                                credentials: 'include',
                                headers: {{
                                    'Accept': 'application/json',
                                    'Content-Type': 'application/json'
                                }}
                            }});
                            
                            if (!response.ok) {{
                                return {{
                                    success: false,
                                    status: response.status,
                                    statusText: response.statusText
                                }};
                            }}
                            
                            const data = await response.json();
                            return {{
                                success: true,
                                data: data
                            }};
                        }} catch (error) {{
                            return {{
                                success: false,
                                error: error.toString()
                            }};
                        }}
                    }}''')
                    
                    if response['success']:
                        if 'data' in response['data'] and 'data' in response['data']['data']:
                            companies = response['data']['data']['data']
                            
                            if companies:
                                for company in companies:
                                    company_name = company.get('company_name', '')
                                    if company_name:
                                        all_companies.append(company_name)
                                
                                print(f'成功获取 {len(companies)} 家公司')
                                print(f'第一家公司: {companies[0].get("company_name", "未知")}')
                                print(f'最后一家公司: {companies[-1].get("company_name", "未知")}')
                                print(f'累计已获取 {len(all_companies)} 条记录')
                                success = True
                                break
                            else:
                                print(f'第 {page_num} 页没有数据')
                                success = True
                                break
                        else:
                            print(f'第 {page_num} 页API响应格式不符合预期')
                            if attempt < max_retries - 1:
                                print(f'等待 {2 * (attempt + 1)} 秒后重试...')
                                await asyncio.sleep(2 * (attempt + 1))
                    else:
                        print(f'第 {page_num} 页API调用失败: {response.get("statusText", response.get("error", "未知错误"))}')
                        if attempt < max_retries - 1:
                            print(f'等待 {2 * (attempt + 1)} 秒后重试...')
                            await asyncio.sleep(2 * (attempt + 1))
                
                except Exception as e:
                    print(f'第 {page_num} 页发生异常: {str(e)}')
                    if attempt < max_retries - 1:
                        print(f'等待 {2 * (attempt + 1)} 秒后重试...')
                        await asyncio.sleep(2 * (attempt + 1))
            
            if not success:
                print(f'第 {page_num} 页获取失败，跳过')
                failed_pages.append(page_num)
            
            if page_num % 10 == 0:
                print(f'\n=== 进度: 已完成 {page_num}/{total_pages} 页 ({page_num/total_pages*100:.1f}%) ===')
            
            delay = random.uniform(0.5, 1.5)
            await asyncio.sleep(delay)
        
        print(f'\n=== 爬取完成 ===')
        print(f'总共爬取到 {len(all_companies)} 条公司记录')
        print(f'失败的页面: {failed_pages}')
        
        unique_companies = list(set(all_companies))
        print(f'去重后共有 {len(unique_companies)} 家不同的公司')
        
        with open('simuwang_companies_all.txt', 'w', encoding='utf-8') as f:
            for company in unique_companies:
                f.write(f'{company}\n')
        
        print(f'\n数据已保存到 simuwang_companies_all.txt')
        
        with open('simuwang_companies_all.json', 'w', encoding='utf-8') as f:
            json.dump({
                'total_records': len(all_companies),
                'unique_companies': len(unique_companies),
                'failed_pages': failed_pages,
                'companies': unique_companies
            }, f, ensure_ascii=False, indent=2)
        
        print(f'详细数据已保存到 simuwang_companies_all.json')
        
        print('\n按Enter键关闭浏览器...')
        input()
        await browser.close()

if __name__ == '__main__':
    asyncio.run(fetch_all_companies())