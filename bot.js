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


//bot.launch()
//console.log("bot is started")

bot.catch((err)=>{
  console.error('Bot error:',err)
})

// Render sets RENDER_EXTERNAL_URL and PORT for web services.
// There we use a webhook (Render needs an open port); locally we use long polling.
const domain=process.env.RENDER_EXTERNAL_URL || process.env.WEBHOOK_DOMAIN
const launch= domain
  ? bot.launch({
      webhook:{
        domain,
        port:Number(process.env.PORT) || 3000,
        // answers Render's health checks and any other non-Telegram request
        cb:(req,res)=>{ res.statusCode=200; res.end('ok') },
      },
    })
  : bot.launch()

launch.catch((err)=>{
  console.error('Failed to start bot:',err)
  process.exit(1)
})
console.log(domain ? `bot is started (webhook on ${domain})` : 'bot is started (polling)')

process.once('SIGINT',()=>bot.stop('SIGINT'))
process.once('SIGTERM',()=>bot.stop('SIGTERM'))