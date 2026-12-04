// @ts-check

// @ts-ignore
import isPalindrome from '~/utils/isPalindrome'
// @ts-ignore
import parsePalindrome from '~/utils/parsePalindrome'

/**
 * @param {string} value
 * @returns {{ text: string, repeat: boolean }}
 */
export default function (value) {
  if (!isPalindrome(value)) {
    return {
      text: '',
      repeat: false
    }
  }

  return parsePalindrome(value)
}
