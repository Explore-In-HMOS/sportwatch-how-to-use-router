import router from '@system.router'

export default {
    data: {
        title: ''
    },
    gotoSecondPage() {
        router.replace({
            uri: "pages/secondpage/secondpage"
        })
    },
    onInit() {
        this.title = this.$t('strings.home_page');
    }
};
