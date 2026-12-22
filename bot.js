const {Telegraf}=require('telegraf')
const apicall = require('./gemini')
require('dotenv').config()

const bot=new Telegraf(process.env.BOTTOKEN)
bot.start((ctx)=>{
    ctx.reply('Hi, i am your suppoter bot')
ctx.reply('how can i help you')

ctx.reply('do not ask  me any qeustion ok ')
})
bot.command('location',(ctx)=>{

    ctx.replyWithLocation( 40.4637, -3.7492 )
})
bot.command("image", async (ctx) => { 
    await ctx.replyWithPhoto("https://images.unsplash.com/photo-1497316730643-415fac54a2af?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
        { caption: "Here is your image!" }); 
    });
    bot.on('text',async(ctx)=>{
    let response = await apicall(ctx.message.text);
    ctx.reply(response)
    })


bot.launch()
console.log("bot is started")