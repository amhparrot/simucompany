import asyncio
import json
from playwright.async_api import async_playwright

async def fetch_companies_directly():
    """直接调用API获取公司数据"""
    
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
        
        print('=== 步骤3: 直接调用分页API ===')
        all_companies = []
        
        for page_num in range(1, 4):
            print(f'\n=== 获取第 {page_num} 页数据 ===')
            
            api_url = f'https://sppwapi.simuwang.com/sun/company/collections?page={page_num}&size=20&condition=%7B%22company_type%22:%221%22%7D&sort_name&pool_type=1'
            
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
                print(f'API调用成功，状态码: {response["data"].get("code", "未知")}')
                
                if 'data' in response['data'] and 'data' in response['data']['data']:
                    companies = response['data']['data']['data']
                    print(f'找到 {len(companies)} 家公司')
                    
                    if companies:
                        for company in companies:
                            company_name = company.get('company_name', '')
                            if company_name:
                                all_companies.append(company_name)
                        
                        print(f'第一家公司: {companies[0].get("company_name", "未知")}')
                        print(f'最后一家公司: {companies[-1].get("company_name", "未知")}')
                else:
                    print('API响应格式不符合预期')
                    print(json.dumps(response['data'], ensure_ascii=False, indent=2))
            else:
                print(f'API调用失败: {response.get("statusText", response.get("error", "未知错误"))}')
        
        print(f'\n=== 总共爬取到 {len(all_companies)} 条公司记录 ===')
        
        unique_companies = list(set(all_companies))
        print(f'去重后共有 {len(unique_companies)} 家不同的公司')
        
        print('\n=== 公司列表 ===')
        for i, company in enumerate(unique_companies, 1):
            print(f'{i}. {company}')
        
        with open('simuwang_companies_api.txt', 'w', encoding='utf-8') as f:
            for company in unique_companies:
                f.write(f'{company}\n')
        
        print('\n数据已保存到 simuwang_companies_api.txt')
        
        print('\n按Enter键关闭浏览器...')
        input()
        await browser.close()

if __name__ == '__main__':
    asyncio.run(fetch_companies_directly())