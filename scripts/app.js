const app = Vue.createApp({
    data() {
        return {
            randInfo: [],
            weatherInfo: [], 
            dictionaryInfo:[],
            weatherUrl:'https://comp6062.liamstewart.ca/weather-data',
            dictionaryUrl:'https://comp6062.liamstewart.ca/api/define',
            randomNameUrl:'https://comp6062.liamstewart.ca/random-user-data', 
            city:'London',
            province:'Ontario',
            country:'Canada',
            wordValue:'',
            word:'',
            phoneticValue:'',
            definitionValue:'',
            buttonPressed: false,
            weatherFlag: true,
            dictFlag: true
        }
    },
    created(){
        this.fetchRandomName();
        this.getWeatherData();
    },
    methods: {
        fetchRandomName(){
            fetch(this.randomNameUrl)
            .then(response => {
                if(response.ok){
                    return response.json();
                }
                else{
                    console.log('Error occured');
                }
            })
            .then(data => {
                this.randInfo = data;
            })
            .catch(error => {
                console.log('Total Failure');
            });
        },

        createLocationUrl(){
            console.log(this.weatherUrl + '?city=' + this.city + '&province=' + this.province + '&country=' +this.country);
            return this.weatherUrl + '?city=' + this.city + '&province=' + this.province + '&country=' +this.country;
        },

        getWeatherData(){
            fetch(this.createLocationUrl())
            .then(response => {
                if(response.ok){
                    this.weatherFlag = true;
                    return response.json();
                }
                else{
                    this.weatherFlag = false;
                    console.log('No weather data for the given location');
                }
            })
            .then(data => {
                this.weatherInfo = data;
            })
            .catch(error => {
                console.log('Total Failure');
                this.weatherFlag = false;
            });
        }, 

        createDictionaryUrl(){
            return this.dictionaryUrl + '?word=' + this.word;
        },

        getDictionaryData(){
            fetch(this.createDictionaryUrl())
            .then(response => {
                if(response.ok){
                    this.dictFlag = true;
                    return response.json();
                }
                else{
                    this.dictFlag = false;
                    console.log('No definition Found');
                }
            })
            .then(data => {
                this.dictionaryInfo = data;
                this.wordValue = data['word'];
                this.phoneticValue = data['phonetic'];
                this.definitionValue = data['definition'];
                this.buttonPressed = true;          
            })
            .catch(error => {
                this.sdictFlag = false;
                console.log('Total Failure');
            });
        }
    }
});
app.mount('#app')