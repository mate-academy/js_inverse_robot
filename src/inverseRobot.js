'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const checkArray = Object.values(robot);

  checkArray.sort();

  for (let i = 0; i < checkArray.length; i++) {
    if (checkArray[i] === checkArray[i + 1]) {
      return null;
    }
  }

  const mirror = {};

  for (const key in robot) {
    mirror[robot[key]] = key;
  }

  return mirror;
}

module.exports = inverseRobot;
