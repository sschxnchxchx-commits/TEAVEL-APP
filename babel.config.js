module.exports = function (api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
    plugins: ["nativewind/babel"], // <--- บรรทัดนี้จะเสกให้ปุ่มเป็นสีดำและตัวหนาครับ
  };
};
