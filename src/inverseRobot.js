'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  // write code here
  const arrayValue = Object.keys(robot);
  const arrayKey = Object.values(robot);
  const result = {};

  for (const char in arrayValue) {
    if (result.hasOwnProperty(arrayKey[char])) {
      return null;
    }
    result[arrayKey[char]] = arrayValue[char];
  }

  return result;
}

module.exports = inverseRobot;
