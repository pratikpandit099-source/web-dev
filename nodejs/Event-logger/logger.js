const fs = require("fs")
const os = require("os")// it accesses all information about our hardware

const EventEmitter = require('events');
const { setInterval } = require("timers");

class Logger extends EventEmitter{
    log(message) {
      this.emit("message", { message}); // it is used to throw an event
    }// this is defination part of log. to throw event we have to use log
}

const logger = new Logger()
const logFile = './eventlog.txt'


//method responsible for grabbing data
const logToFile = (event) => {
    const logMessage = `${new Date().toISOString()} -${event.message}\n`
    fs.appendFileSync(logFile,logMessage)
}


logger.on("message", logToFile)// event driven architecture (if message event is happening then execute the logToFile  )
 // the event emmiter and listener needs to be same hear is message

setInterval(() => {
    const memoryUsage = (os.freemem() / os.totalmem()) * 100
    logger.log(`current memory usage ${memoryUsage.toFixed(2)}`)
    
},3000);

logger.log("server started")
logger.log("Applicatipn Event Occured")
