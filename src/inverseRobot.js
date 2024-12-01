'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const obj = {};
  const robotValues = Object.values(robot);
  const noRepeated = robotValues.filter((item, index) => {
    return robotValues.indexOf(item) === index;
  });

  if (robotValues.length !== noRepeated.length) {
    return null;
  }

  for (const key in robot) {
    obj[robot[key]] = key;
  }

  return obj;
}

module.exports = inverseRobot;
