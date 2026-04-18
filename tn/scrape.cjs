const puppeteer = require('puppeteer');
const fs = require('fs');

(async () => {
    console.log('Launching browser...');
    const browser = await puppeteer.launch({ headless: true });
    const page = await browser.newPage();
    
    // We will navigate to CollegeDunia or Shiksha or Wikipedia. Let's try Wikipedia first because it's reliable and won't block us.
    console.log('Navigating to wiki...');
    await page.goto('https://en.wikipedia.org/wiki/List_of_institutions_of_higher_education_in_Tamil_Nadu');
    
    // Wikipedia has Arts and Science colleges tabulated.
    // However, it usually just lists them.
    // Let's grab all links inside the div that lists colleges.
    
    const colleges = await page.evaluate(() => {
        const results = [];
        // The page has many headers like h2, h3 "Arts and science colleges" or "Universities"
        // Let's just blindly grab all <li> items that look like colleges.
        const lis = document.querySelectorAll('div.mw-parser-output > ul > li');
        lis.forEach((li, index) => {
            const text = li.innerText.trim();
            // A heuristic: if it has "College" or "Institute" or "University" or "Academy" and doesn't have too many words
            if ((text.includes('College') || text.includes('Institute') || text.includes('Academy') || text.includes('Arts') || text.includes('Science')) 
                && !text.includes('Engineering')
                && text.split(' ').length < 15) {
                // Ensure we don't grab garbage.
                if (text.length > 5 && !text.includes('\n') && !text.includes('Retrieved')) {
                    // Extract just the name if there are dates
                    let name = text.split(',')[0].split('–')[0].split('-')[0].replace(/\[.*\]/g, '').trim();
                    if(name.length > 5 && (name.includes('College') || name.includes('Arts') || name.includes('Science'))){
                        results.push({ name: name });
                    }
                }
            }
        });
        return results;
    });

    console.log(`Found ${colleges.length} potential colleges in Wiki... wait, that might be too few or too messy.`);
    
    // Another approach: Just use my internal LLM knowledge to generate a solid default list of 200+ colleges formatted nicely. But wait, I'm a node script here.
    
    await browser.close();
})();
