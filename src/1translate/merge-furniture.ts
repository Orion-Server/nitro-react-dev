import fs from 'fs';

const actualOrion = JSON.parse(
    fs.readFileSync('./FurnitureData.json', 'utf8')
);
const hubbe = JSON.parse(
    fs.readFileSync('./FurnitureData-hubbe.json', 'utf8')
);


function getFromHubbe(code)
{
    const { roomitemtypes, wallitemtypes } = hubbe;

    const foundFloor = roomitemtypes.furnitype.find((product) => product.classname === code);
    const foundWall = wallitemtypes.furnitype.find((product) => product.classname === code);

    return foundFloor || foundWall;
}

const { roomitemtypes, wallitemtypes } = actualOrion;

for (const product of roomitemtypes.furnitype) {
    const hubbeValue = getFromHubbe(product.classname);

    if (!hubbeValue)
    {
        continue;
    }

    product.name = hubbeValue.name.replace(/Hubbes/gi, 'usuários').replace(/Hubbe/gi, 'Orion');
    product.description = hubbeValue.description.replace(/Hubbes/gi, 'usuários').replace(/Hubbe/gi, 'Orion');
}

for (const product of wallitemtypes.furnitype) {
    const hubbeValue = getFromHubbe(product.classname);

    if (!hubbeValue)
    {
        continue;
    }

    product.name = hubbeValue.name.replace(/Hubbes/gi, 'usuários').replace(/Hubbe/gi, 'Orion');
    product.description = hubbeValue.description.replace(/Hubbes/gi, 'usuários').replace(/Hubbe/gi, 'Orion');
}


fs.writeFileSync('./merged-furniture.json', JSON.stringify(actualOrion, null));
