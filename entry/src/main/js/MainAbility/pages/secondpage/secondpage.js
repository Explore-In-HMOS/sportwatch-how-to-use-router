import router from '@system.router'

export default {
    data: {
        title: ''
    },
    gotoHomePage() {
        router.replace({
            uri: "pages/index/index"
        })
    },
    onInit() {
        this.title = this.$t('strings.second_page');
    }
};
