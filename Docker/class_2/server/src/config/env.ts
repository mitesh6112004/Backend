

interface Env{ 
    MONGO_URL: string,
    REDIS_URL: string
}

function requireEnv(key : string): string | never{
    if(process.env[key]){
        return process.env[key]
    }

    throw new Error(`Envirnonment variable ${key} is require but not set.`)
}
 
const ENV: Readonly<Env> = {
    MONGO_URL : requireEnv("MONGO_URL"),
    REDIS_URL : requireEnv("REDIS_URL")

}

export default ENV ; 