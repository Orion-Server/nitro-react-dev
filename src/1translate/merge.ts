import fs from 'fs';

const actualOrion = JSON.parse(
    fs.readFileSync('./ExternalTexts.json', 'utf8')
) as Record<string, string>;
const hubbe = JSON.parse(
    fs.readFileSync('./ExternalTexts-hubbe.json', 'utf8')
) as Record<string, string>;

const mergedWithHubbe = {};

const counter = {
    notFound: 0,
    length: Object.keys(actualOrion).length,
    found: 0,
    whichNotFoundInHubbe: [],
};
for (const key of Object.keys(actualOrion))
{
    if (!hubbe[key])
    {
        counter.notFound++;
        counter.whichNotFoundInHubbe.push(key);
        console.debug(`${counter.notFound} Key not found: ${key}`);
        mergedWithHubbe[key] = actualOrion[key];
        continue;
    }
    counter.found++;
    mergedWithHubbe[key] = hubbe[key]
        .replace(/Hubbes/gi, 'usuários')
        .replace(/Hubbe/gi, 'Orion');
}

const habblet = JSON.parse(
    fs.readFileSync('./habblet_texts.json', 'utf8')
) as Record<string, string>;

const mergedWithHabblet = mergedWithHubbe;

const habbletCounter = {
    notFound: 0,
    length: Object.keys(habblet).length,
    found: 0,
    whichNotFoundInHabblet: [],
};

for (const key of Object.keys(mergedWithHubbe))
{
    if (!habblet[key])
    {
        habbletCounter.notFound++;
        habbletCounter.whichNotFoundInHabblet.push(key);
        console.debug(
            `${habbletCounter.notFound} Habblet Key not found: ${key}`
        );
        mergedWithHabblet[key] = mergedWithHubbe[key];
        continue;
    }

    if (counter.whichNotFoundInHubbe.includes(key))
    {
        habbletCounter.found++;
        mergedWithHabblet[key] = habblet[key]
            .replace(/Habblets/gi, 'usuários')
            .replace(/Habblet/gi, 'Orion');
    }
}

console.log(counter);
console.log(habbletCounter);

fs.writeFileSync('./merged.json', JSON.stringify(mergedWithHabblet, null));
