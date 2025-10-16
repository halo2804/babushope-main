import I18n from 'react-native-i18n';
import vi from './vi';
import en from './en';
import cn from './cn';
import kr from './kr';
import jp from './jp';
I18n.fallbacks = true;
I18n.translations = {
    vi,
    en,
    cn,
    kr,
    jp
};
export default I18n;