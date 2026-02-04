<template>
  <view class="container">
    <view class="content">
      <!-- 大横幅区 -->
      <view class="hero-banner">
        <image
          src="@/static/mumu.png"
          class="hero-image"
          mode="aspectFill"
        />
        
      </view>

      <!-- 公告栏：内容自右向左滚动，不点击进入详情 -->
      <view class="announcement-bar">
        <image
          src="/static/images/icon/notify.png"
          class="announcement-icon"
          mode="aspectFit"
        />
        <text class="announcement-label">公告</text>
        <view class="announcement-content">
          <view class="announcement-marquee">
            <text class="announcement-text">{{ (news && news.length > 0) ? news[0].title : '下单后请联系客服！' }}</text>
          </view>
        </view>
      </view>

      <!-- 商品列表 -->
      <view
        v-if="taglist && taglist.length && taglist[0] && taglist[0].prods && taglist[0].prods.length"
        class="product-section"
      >
        <view class="section-header">
          <text class="section-title">商品列表</text>
          <view
            class="more-link"
            @tap="toClassifyPage"
          >
            <text>更多</text>
            <text class="arrow-right">></text>
          </view>
        </view>
        <view class="product-grid">
          <block
            v-for="(prod, prodIndex) in taglist[0].prods"
            :key="prodIndex"
          >
            <view
              class="product-card"
              :data-prodid="prod.prodId"
              @tap="toProdPage"
            >
              <view class="product-image-wrapper">
                <img-show
                  :src="prod.pic"
                  :class-list="['product-image']"
                />
                <view
                  v-if="prod.tagNames || prod.brief"
                  class="product-tags"
                >
                  <text
                    v-if="prod.tagNames"
                    v-for="(tagName, tagNameIndex) in prod.tagNames.split(',')"
                    :key="tagNameIndex"
                    class="product-tag"
                  >
                    {{ tagName }}
                  </text>
                  <text
                    v-else-if="prod.brief"
                    class="product-tag"
                  >
                    {{ prod.brief }}
                  </text>
                </view>
              </view>
              <view class="product-info">
                <view class="product-name">{{ prod.prodName }}</view>
                <view class="product-footer">
                  <view class="product-price">
                    <text class="price-symbol">¥</text>
                    <text class="price-integer">{{ wxs.parsePrice(prod.price)[0] }}</text>
                    <text class="price-decimal">.{{ wxs.parsePrice(prod.price)[1] }}</text>
                  </view>
                  <view
                    class="cart-btn"
                    @tap.stop="addToCart(prod)"
                  >
                    <image
                      src="@/static/images/tabbar/basket-sel.png"
                      class="cart-icon"
                    />
                  </view>
                </view>
              </view>
            </view>
          </block>
        </view>
      </view>
    </view>

    <view
      v-if="updata"
      class="updata"
    >
      <block
        v-for="(item, index) in taglist"
        :key="index"
      >
        <!-- 每日上新 -->
        <view
          v-if="item.style==='2' && item.prods && item.prods.length"
          class="up-to-date"
        >
          <view class="title">
            <text>{{ item.title }}</text>
            <view
              class="more-prod-cont"
              data-sts="0"
              :data-id="item.id"
              :data-title="item.title"
              @tap="toClassifyPage"
            >
              <text class="more">
                查看更多
              </text>
            </view>
          </view>
          <view class="item-cont">
            <block
              v-for="(prod, index2) in item.prods"
              :key="index2"
            >
              <view
                class="prod-item"
                :data-prodid="prod.prodId"
                @tap="toProdPage"
              >
                <view>
                  <view class="imagecont">
                    <img-show
                      :src="prod.pic"
                      :class-list="['prodimg']"
                    />
                  </view>
                  <view class="prod-text">
                    {{ prod.prodName }}
                  </view>
                  <view class="price">
                    <text class="symbol">
                      ￥
                    </text>
                    <text class="big-num">
                      {{ wxs.parsePrice(prod.price)[0] }}
                    </text>
                    <text class="small-num">
                      .{{ wxs.parsePrice(prod.price)[1] }}
                    </text>
                  </view>
                </view>
              </view>
            </block>
          </view>
        </view>

        <!-- 商城热卖 -->
        <view
          v-if="item.style==='1' && item.prods && item.prods.length"
          class="hot-sale"
        >
          <view class="title">
            <text>{{ item.title }}</text>
            <view
              class="more-prod-cont"
              data-sts="0"
              :data-id="item.id"
              :data-title="item.title"
              @tap="toClassifyPage"
            >
              <text class="more">
                更多
              </text>
              <text class="arrow" />
            </view>
          </view>
          <view class="hotsale-item-cont">
            <block
              v-for="(prod, index2) in item.prods"
              :key="index2"
            >
              <view
                class="prod-items"
                :data-prodid="prod.prodId"
                @tap="toProdPage"
              >
                <view class="hot-imagecont">
                  <img-show
                    :src="prod.pic"
                    :class-list="['hotsaleimg']"
                  />
                </view>
                <view class="hot-text">
                  <view class="hotprod-text">
                    {{ prod.prodName }}
                  </view>
                  <view class="prod-info">
                    {{ prod.brief }}
                  </view>
                  <view class="prod-text-info">
                    <view class="price">
                      <text class="symbol">
                        ￥
                      </text>
                      <text class="big-num">
                        {{ wxs.parsePrice(prod.price)[0] }}
                      </text>
                      <text class="small-num">
                        .{{ wxs.parsePrice(prod.price)[1] }}
                      </text>
                    </view>
                    <image
                      src="@/static/images/tabbar/basket-sel.png"
                      class="basket-img"
                    />
                  </view>
                </view>
              </view>
            </block>
          </view>
        </view>

        <!-- 更多宝贝 -->
        <view
          v-if="item.style==='0' && item.prods && item.prods.length"
          class="more-prod"
        >
          <view class="title">
            {{ item.title }}
          </view>
          <view class="prod-show">
            <block
              v-for="(prod, index2) in item.prods"
              :key="index2"
            >
              <view
                class="show-item"
                :data-prodid="prod.prodId"
                @tap="toProdPage"
              >
                <view class="more-prod-pic">
                  <img-show
                    :src="prod.pic"
                    :class-list="['more-pic']"
                  />
                </view>
                <view class="prod-text-right">
                  <view class="prod-text more">
                    {{ prod.prodName }}
                  </view>
                  <view class="prod-info">
                    {{ prod.brief }}
                  </view>
                  <view class="b-cart">
                    <view class="price">
                      <text class="symbol">
                        ￥
                      </text>
                      <text class="big-num">
                        {{ wxs.parsePrice(prod.price)[0] }}
                      </text>
                      <text class="small-num">
                        .{{ wxs.parsePrice(prod.price)[1] }}
                      </text>
                    </view>
                    <image
                      src="@/static/images/tabbar/basket-sel.png"
                      class="basket-img"
                      @tap.stop="addToCart(prod)"
                    />
                  </view>
                </view>
              </view>
            </block>
          </view>
        </view>
      </block>
    </view>
  </view>
</template>

<script setup>
const wxs = number()
const indicatorColor = ref('#d1e5fb')
const indicatorActiveColor = ref('#1b7dec')
const autoplay = ref(true)
const interval = ref(2000)
const duration = ref(1000)
const indexImgs = ref([])
const seq = ref(0)
const news = ref([])
const taglist = ref([])
const updata = ref(true)

onLoad(() => {
  getAllData()
})
onShow(() => {
  // #ifdef MP-WEIXIN
  uni.getSetting({
    success (res) {
      if (!res.authSetting['scope.userInfo']) {
        uni.navigateTo({
          url: '/pages/login/login'
        })
      }
    }
  })
  // #endif
  http.getCartCount() // 重新计算购物车总数量
})

onPullDownRefresh(() => {
  // 模拟加载
  setTimeout(() => {
    getAllData()
    uni.stopPullDownRefresh() // 停止下拉刷新
  }, 100)
})

const getAllData = () => {
  http.getCartCount()// 重新计算购物车总数量
  getNoticeList()
  getTag()
}

const toProdPage = (e) => {
  const prodid = e.currentTarget.dataset.prodid

  if (prodid) {
    uni.navigateTo({
      url: '/pages/prod/prod?prodid=' + prodid
    })
  }
}
/**
 * 加入购物车
 * @param item
 */
const addToCart = (item) => {
  uni.showLoading({
    mask: true
  })
  http.request({
    url: '/prod/prodInfo',
    method: 'GET',
    data: {
      prodId: item.prodId
    }
  })
    .then(({ data }) => {
      http.request({
        url: '/p/shopCart/changeItem',
        method: 'POST',
        data: {
          basketId: 0,
          count: 1,
          prodId: data.prodId,
          shopId: data.shopId,
          skuId: data.skuList[0].skuId
        }
      })
        .then(() => {
          uni.hideLoading()
          http.getCartCount() // 重新计算购物车总数量
          uni.showToast({
            title: '加入购物车成功',
            icon: 'none'
          })
        })
    })
}

const toCouponCenter = () => {
  uni.showToast({
    icon: 'none',
    title: '该功能未开源'
  })
}

/**
 * 跳转搜索页
 */
const toSearchPage = () => {
  uni.navigateTo({
    url: '/pages/search-page/search-page'
  })
}

/**
 * 跳转商品活动页面
 * @param e
 */
const toClassifyPage = (e) => {
  let url = '/pages/prod-classify/prod-classify?sts=0'
  
  // 如果是从首页"更多"按钮点击，传递第一个tag的id
  if (taglist.value && taglist.value.length > 0 && taglist.value[0]) {
    const firstTag = taglist.value[0]
    url += '&tagid=' + firstTag.id
    if (firstTag.title) {
      url += '&title=' + encodeURIComponent(firstTag.title)
    }
  }
  
  // 如果是从其他地方点击（如updata区域的更多按钮）
  if (e && e.currentTarget) {
    const sts = e.currentTarget.dataset.sts
    const id = e.currentTarget.dataset.id
    const title = e.currentTarget.dataset.title
    
    if (sts) {
      url = '/pages/prod-classify/prod-classify?sts=' + sts
    }
    
    if (id) {
      url += '&tagid=' + id + '&title=' + (title || '')
    }
  }

  uni.navigateTo({
    url
  })
}
/**
 * 跳转公告列表页面
 */
const onNewsPage = () => {
  uni.navigateTo({
    url: '/pages/recent-news/recent-news'
  })
}

const getNoticeList = () => {
  // 加载公告
  http.request({
    url: '/shop/notice/topNoticeList',
    method: 'GET',
    data: {}
  })
    .then(({ data }) => {
      news.value = data
    })
}

/**
 * 加载商品标题分组列表（只加载第一个tag）
 */
const getTag = () => {
  http.request({
    url: '/prod/tag/prodTagList',
    method: 'GET',
    data: {}
  })
    .then(({ data }) => {
      if (data && data.length > 0) {
        // 只保留第一个tag
        taglist.value = [data[0]]
        // 只获取第一个tag的商品
        getTagProd(data[0].id, 0)
      } else {
        taglist.value = []
      }
    })
}

const getTagProd = (id, index) => {
  http.request({
    url: '/prod/prodListByTagId',
    method: 'GET',
    data: {
      tagId: id,
      size: 10
    }
  })
    .then(({ data }) => {
      const taglistParam = taglist.value
      taglistParam[index].prods = data.records || []
      taglist.value = taglistParam
    })
}
</script>

<style scoped lang="scss">
@use './index.scss';
</style>
