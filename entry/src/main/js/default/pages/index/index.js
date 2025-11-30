import fetch from '@system.fetch';

export default {
  data: {
    v: "还在初始化或者没有成功",
  },
  onInit() {
    try {
      fetch.fetch({
        url: "https://api.bilibili.com/x/web-interface/view",
        data: {
          bvid: "BV1nmaezcEcb"
        },
        header: {
          "Content-Type": "application/json"
        },
        method: "GET",
        responseType: "json",

        success: (res) => {
          console.info("fetch success:");
          const data = res.data;
          const watchInfo = {
            title: data.title,
            author: data.owner.name,
            views: data.stat.view,
            likes: data.stat.like,
          };
          this.v = `${watchInfo.title}\n作者: ${watchInfo.author}\n播放: ${watchInfo.views}  点赞: ${watchInfo.likes}`;
        },

        fail: (err) => {
          console.info("fetch fail:");
          this.v = err;
        },

        complete: () => {
          console.info("fetch complete");
        }
      });
    } catch(e) {
      console.error(e)
      this.v = e;
    }
  }
}
