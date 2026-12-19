module.exports = {
 title:'Ember Field Guide', url:'https://timedilationv2.github.io', baseUrl:'/docusaurus/',
 onBrokenLinks:'throw',
 presets:[['classic',{blog:false,docs:{routeBasePath:'/',sidebarPath:require.resolve('./sidebar.js')},theme:{customCss:require.resolve('./style.css')}}]],
 themeConfig:{navbar:{title:'◈  Ember  /  Field Guide',items:[{href:'https://github.com/timedilationv2/docusaurus/tree/ember-guide',label:'Source',position:'right'}]}}
}