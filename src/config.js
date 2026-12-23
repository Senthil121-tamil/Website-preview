// Edit everything about the business here.
export const business={name:'White Atelier',phone:'+91 00000 00000',whatsapp:'910000000000', // digits only, with country code
email:'hello@example.com',address:'Your shop address, City, PIN',hours:'Your business hours',
map:'Chennai, Tamil Nadu',socials:{Instagram:'https://instagram.com/',Facebook:'https://facebook.com/'}};
const u=id=>`https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1200&q=75`;
export const images={hero:u('1528459801416-a9e53bbf4e17'),about:u('1558171813-4c088753af8f')};
// name, type, composition, texture, width, uses, description, image. Sample data: confirm before launch.
export const fabrics=[
['Premium Cotton','Cotton','100% cotton (sample)','Soft, matte','58 in','Shirts, kurtas','Breathable everyday cloth.',u('1521572163474-6864f9cf17ab')],
['Pure Linen','Linen','100% linen (sample)','Slubbed, crisp','56 in','Summer wear, dresses','Airy weave with natural grain.',u('1528459801416-a9e53bbf4e17')],
['Luxury Silk','Silk','100% silk (sample)','Smooth, lustrous','44 in','Weddings, traditional wear','Fluid drape with a quiet sheen.',u('1558171813-4c088753af8f')],
['Satin Fabric','Satin','Satin weave (sample)','Glossy face','58 in','Gowns, linings','Light-catching surface.',u('1515886657613-9f3515b0c78f')],
['Polyester Fabric','Polyester','100% polyester (sample)','Even, smooth','58 in','Linings, events','Easy-care and crease resistant.',u('1489987707025-afc232f7ea0f')],
['Uniform Fabric','Uniform','Poly-cotton (sample)','Firm twill','58 in','School and corporate uniforms','Built for frequent washing.',u('1596755094514-f87e34085b2c')],
['Designer White Fabric','Designer','Varies by design','Textured','44 in','Boutique collections','Dobby and embroidered whites.',u('1620799140408-edc6dcb6d633')],
['Bulk Fabric Rolls','Bulk','Chosen per order','As selected','On request','Manufacturers, garment makers','Full rolls for production.',u('1558171813-4c088753af8f')]
].map(([name,type,composition,texture,width,uses,text,image])=>({name,type,composition,texture,width,uses,text,image,orders:type==='Bulk'?['Wholesale']:['Wholesale','Retail']}));
export const clothing=[["Men's White Shirts",u('1596755094514-f87e34085b2c')],['White Trousers',u('1473966968600-fa801b869a1a')],['White Kurtas',u('1620799140408-edc6dcb6d633')],["Women's White Dresses",u('1515886657613-9f3515b0c78f')],['White Traditional Wear',u('1558171813-4c088753af8f')],['White Uniforms',u('1489987707025-afc232f7ea0f')],['Custom White Clothing',u('1521572163474-6864f9cf17ab')]];
