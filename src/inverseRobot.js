'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const resultObj = {};

  for (const key in robot) {
    if (resultObj.hasOwnProperty([robot[key]])) {
      return null;
    }
    resultObj[robot[key]] = key;
  }

  return resultObj;
}

module.exports = inverseRobot;
