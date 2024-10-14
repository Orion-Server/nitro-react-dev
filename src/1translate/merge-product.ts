import fs from 'fs';

type Product = {
    code: string;
    name: string;
    description: string;
}

type ProductData = {
    productdata: {
        product: Product[];
    }
}

const actualOrion = JSON.parse(
    fs.readFileSync('./ProductData-original.json', 'utf8')
) as ProductData;
const hubbe = JSON.parse(
    fs.readFileSync('./ProductData-hubbe.json', 'utf8')
) as ProductData;


function getFromHubbe(code)
{
    const found = hubbe.productdata.product.find((product) => product.code === code);
    if (!found)
    {
        console.debug(`Key not found: ${code}`);
        return null;
    }
    return found;
}

const mergedWithHubbe: Product[] = [];

const counter = {
    notFound: 0,
    length: Object.keys(actualOrion).length,
    found: 0,
    whichNotFoundInHubbe: [],
};
for (const product of actualOrion.productdata.product)
{
    const hubbeValue = getFromHubbe(product.code);
    if (!hubbeValue)
    {
        counter.notFound++;
        counter.whichNotFoundInHubbe.push(product.code);
        mergedWithHubbe.push(product);
        continue;
    }

    counter.found++;
    mergedWithHubbe.push({
        code: product.code,
        name: hubbeValue.name.replace(/Hubbes/gi, 'usuários').replace(/Hubbe/gi, 'Orion'),
        description: hubbeValue.description.replace(/Hubbes/gi, 'usuários').replace(/Hubbe/gi, 'Orion')
    });
}

console.log(counter);

const finalObject: ProductData = {
    productdata: {
        product: mergedWithHubbe
    }
};

fs.writeFileSync('./merged-products.json', JSON.stringify(finalObject, null));
