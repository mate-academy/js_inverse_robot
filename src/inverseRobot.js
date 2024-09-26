'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const reverseObj = {};

  for (const key in robot) {
    if (reverseObj.hasOwnProperty([robot[key]])) {
      return null;
    } else {
      reverseObj[robot[key]] = key;
    }
  }

  return reverseObj;
}

module.exports = inverseRobot;
