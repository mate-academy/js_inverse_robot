'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  let key;
  const newObj = {};

  for (key in robot) {
    // use RegEx without flags to test only first character
    if (/[A-Z0-9]/.test(key.toString)) {
      if (newObj.hasOwnProperty(robot[key])) {
        return null;
      }
      newObj[robot[key]] = key;
    }
  }

  return newObj;
}

module.exports = inverseRobot;
