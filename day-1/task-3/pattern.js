// function createUser({name,email,role="viewer",createdAt= Date.now()}){
//     if(!name && !email){
//         throw new Error(`all fields are required`)
//     }

//     return Object.freeze({
//         id:crypto.randomUUID(),
//         name,
//         email,
//         role,
//         createdAt
//     })
// }

// console.log(createUser({
//     name:'akshay',
//     email:'akshay.antony@vonnue.com'
// }))

// ########### QueryBuilder ###########

// class QueryBuilder{
//     constructor(){
//         this.table = ''
//         this.condition = ''
//         this.fields = []
//         this.limitno = 0
//     }

//     from(table){
//         this.table = table
//         return this
//     }

//     where(condition){
//         this.condition = condition
//         return this
//     }

//     select(...fields){
//         for(let field of fields){
//             this.fields.push(field)
//         }
//         return this
//     }

//     limit(n){
//         this.limitno = n
//         return this
//     }

//     build(){

//         let query = ''

//         console.log(this)
//         if(!this.table) return;

//         if(this.fields.length > 0){
//             query = query + `select ${this.fields} from ${this.table} where ${this.condition} LIMIT ${this.limitno};`
//         }

//         return query

//     }

// }

// let query = new QueryBuilder()
// console.log(query.from("users").where('age < 20').select('name','phone').limit(2).build())

// let query2 = new QueryBuilder()
// console.log(query2.from('users').where('department != CS').select('name','age','phone').limit(100).build())

// ########### QueryBuilder ###########

function createNotification({
    type='error',
    message='default notification message',
    duration=3000,
    dismissible=true} = {}){

        const show = () => {
            console.log(`[${type}]:${message}`)
        }

        return {
            type,
            message,
            duration,
            dismissible,
            show
        }

}

const notification = createNotification({type:'announcement',message:'Holiday sale'})
notification.show()