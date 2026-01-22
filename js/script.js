const quizData = {
    respuestasUsuario:{
                p1:'',
                p2: '',
                p3:'',
                p4: '',
                p5:'',
                p6: '',
                p7:'',
                p8: '',
                p9: '',
                p10: '',
            },
            respuestasCorrectas:{
                p1: 'a',
                p2: 'b',
                p3: 'b',
                p4: 'c',
                p5: 'a',
                p6: 'b',
                p7: 'a',
                p8: 'c',
                p9: 'b',
                p10: 'a',
            },
}
const ap1= Vue.createApp({
    data(){
        return{
            quiz: quizData,
            mensajeFinal: '',
            aciertos: 0,
        }
    },
    methods:{
        verResultados() {
        this.aciertos = 0;

        for (let p in this.quiz.respuestasCorrectas) {
            if (this.quiz.respuestasUsuario[p] === this.quiz.respuestasCorrectas[p]) {
                this.aciertos++;
            }
        }

        if (this.aciertos <= 3) {
            this.mensajeFinal = 'Pobre cosita fea';
        } else if (this.aciertos <= 7) {
            this.mensajeFinal = 'Pues ya es algo';
        } else {
            this.mensajeFinal = '¡Se ve que si le sabes Luisito!';
        }
    }
    }
});


const ap2 = Vue.createApp({
    data(){
        return{
            pregunta: {
                texto: '¿En que año salio el PlayStation 2?',
                imgagen: 'img/Pre_1.jpg',
            },
            respuestasUsuario: quizData.respuestasUsuario
        }
    }
})

const ap3 = Vue.createApp({
    data(){
        return{
            titulo: 'Danos tu nombre para saber quien contesta este test',
            newItem: '',
            items:[{id:1,label:"1er persona en hacerlo: Derek Ortiz"}],
        }
    },
    methods:{
        guardar(){
            if(this.newItem){
                this.items.push({label:this.newItem});
                this.newItem='';
            }
        }
    }
})


